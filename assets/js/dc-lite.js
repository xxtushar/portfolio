/*
 * dc-lite — a tiny stand-in for the Claude Design runtime, so the page logic
 * written for the design canvas runs unchanged on a plain static site.
 *
 * What it supports (only what these pages use):
 *   data-component="Name"        the element a component owns
 *   data-ref="setRoot"           ref callbacks
 *   data-on-<event>="path"       event handlers looked up in renderVals()
 *   data-h="path"                text that re-renders from renderVals()
 *   <template data-if="path">    a block shown while renderVals()[path] is truthy
 *   data-import-props='{...}'    a nested component inside such a block, wired to the parent's handlers
 */
(function () {
  'use strict';

  var registry = {};
  var get = function (obj, path) {
    return String(path).split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  };

  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState() {}
    forceUpdate() {}
  }

  function owned(root, el) { return el.closest('[data-component]') === root; }
  function each(root, sel, fn) {
    if (root.matches(sel)) fn(root);
    root.querySelectorAll(sel).forEach(function (el) { if (owned(root, el)) fn(el); });
  }

  function mount(name, root, props) {
    var factory = registry[name];
    if (!factory) { console.warn('dc-lite: no component', name); return null; }
    var Component = factory.cls || (factory.cls = factory.make(DCLogic));
    var c = new Component(props || {});
    c.state = c.state || {};
    var vals = {}, mounted = false, kids = [];

    function wireEvents(scope) {
      each(scope, '*', function (el) {
        Array.prototype.forEach.call(el.attributes, function (a) {
          if (a.name.indexOf('data-on-') !== 0 || el['__dc_' + a.name]) return;
          el['__dc_' + a.name] = true;
          var type = a.name.slice(8), path = a.value;
          el.addEventListener(type, function (e) {
            var f = get(vals, path);
            if (typeof f === 'function') f(e);
          });
        });
      });
    }

    function update() {
      vals = c.renderVals() || {};
      each(root, '[data-h]', function (el) {
        var v = get(vals, el.getAttribute('data-h'));
        var t = v == null ? '' : String(v);
        if (el.textContent !== t) el.textContent = t;
      });
      each(root, 'template[data-if]', function (t) {
        var on = !!get(vals, t.getAttribute('data-if'));
        if (on && !t.__nodes) {
          var frag = t.content.cloneNode(true);
          t.__nodes = Array.prototype.slice.call(frag.childNodes);
          t.__kids = [];
          t.parentNode.insertBefore(frag, t.nextSibling);
          t.__nodes.forEach(function (n) {
            if (n.nodeType !== 1) return;
            var found = n.matches('[data-import-props]') ? [n] : Array.prototype.slice.call(n.querySelectorAll('[data-import-props]'));
            found.forEach(function (el) {
              var map = JSON.parse(el.getAttribute('data-import-props') || '{}'), p = {};
              Object.keys(map).forEach(function (k) {
                p[k] = function () { var f = get(vals, map[k]); return typeof f === 'function' ? f.apply(null, arguments) : undefined; };
              });
              var kid = mount(el.getAttribute('data-component'), el, p);
              if (kid) t.__kids.push(kid);
            });
          });
          wireEvents(root);
        } else if (!on && t.__nodes) {
          t.__kids.forEach(function (k) { k.unmount(); });
          t.__nodes.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
          t.__nodes = null;
        }
      });
      if (mounted && c.componentDidUpdate) { try { c.componentDidUpdate(); } catch (e) { console.error(e); } }
    }

    c.setState = function (o, cb) {
      Object.assign(c.state, typeof o === 'function' ? o(c.state, c.props) : o);
      update();
      if (typeof cb === 'function') cb();
    };
    c.forceUpdate = function () { update(); };

    update();
    each(root, '[data-ref]', function (el) {
      var f = get(vals, el.getAttribute('data-ref'));
      if (typeof f === 'function') f(el);
    });
    wireEvents(root);
    mounted = true;
    if (c.componentDidMount) { try { c.componentDidMount(); } catch (e) { console.error(e); } }

    return {
      instance: c,
      unmount: function () {
        if (c.componentWillUnmount) { try { c.componentWillUnmount(); } catch (e) { console.error(e); } }
      }
    };
  }

  window.DCLite = {
    define: function (name, make, defaults) { registry[name] = { make: make, defaults: defaults || {} }; },
    start: function () {
      var go = function () {
        document.querySelectorAll('[data-component]').forEach(function (el) {
          if (el.parentElement && el.parentElement.closest('[data-component]')) return; // nested: mounted by its parent
          if (el.__dcMounted) return;
          el.__dcMounted = true;
          var n = el.getAttribute('data-component');
          mount(n, el, Object.assign({}, (registry[n] || {}).defaults));
        });
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
    }
  };
})();
