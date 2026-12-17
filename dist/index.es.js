import { useState as e } from "react";
// \0rolldown/runtime.js
var t = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), n = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
}), r = /* @__PURE__ */ t(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), i = /* @__PURE__ */ t(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === O ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case g: return "Fragment";
				case v: return "Profiler";
				case _: return "StrictMode";
				case S: return "Suspense";
				case C: return "SuspenseList";
				case E: return "Activity";
				case D: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case h: return "Portal";
				case b: return e.displayName || "Context";
				case y: return (e._context.displayName || "Context") + ".Consumer";
				case x:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
				case w: return (n = e.displayName || null) === null ? t(e.type) || "Memo" : n;
				case T:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function r(e) {
			return "" + e;
		}
		function i(e) {
			try {
				r(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var n = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return n.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), r(e);
			}
		}
		function a(e) {
			if (e === g) return "<>";
			if (typeof e == "object" && e && e.$$typeof === T) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function o() {
			return Error("react-stack-top-frame");
		}
		function s(e) {
			if (A.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function c() {
			var e = t(this.type);
			return P[e] || (P[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), (e = this.props.ref) === void 0 ? null : e;
		}
		function l(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: m,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: c
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function u(e, n, r, a, o, c) {
			var u = n.children;
			if (u !== void 0) {
				if (a) {
					if (j(u)) {
						for (a = 0; a < u.length; a++) d(u[a]);
						Object.freeze && Object.freeze(u);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else d(u);
			}
			if (A.call(n, "key")) {
				u = t(e);
				var f = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				a = 0 < f.length ? "{key: someKey, " + f.join(": ..., ") + ": ...}" : "{key: someKey}", L[u + a] || (f = 0 < f.length ? "{" + f.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", a, u, f, u), L[u + a] = !0);
			}
			if (u = null, r !== void 0 && (i(r), u = "" + r), s(n) && (i(n.key), u = "" + n.key), "key" in n) for (var p in r = {}, n) p !== "key" && (r[p] = n[p]);
			else r = n;
			return u && function(e, t) {
				function n() {
					N || (N = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
				}
				n.isReactWarning = !0, Object.defineProperty(e, "key", {
					get: n,
					configurable: !0
				});
			}(r, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), l(e, u, r, function() {
				var e = k.A;
				return e === null ? null : e.getOwner();
			}(), o, c);
		}
		function d(e) {
			f(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === T && (e._payload.status === "fulfilled" ? f(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function f(e) {
			return typeof e == "object" && !!e && e.$$typeof === m;
		}
		var p = n("react"), m = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), g = Symbol.for("react.fragment"), _ = Symbol.for("react.strict_mode"), v = Symbol.for("react.profiler"), y = Symbol.for("react.consumer"), b = Symbol.for("react.context"), x = Symbol.for("react.forward_ref"), S = Symbol.for("react.suspense"), C = Symbol.for("react.suspense_list"), w = Symbol.for("react.memo"), T = Symbol.for("react.lazy"), E = Symbol.for("react.activity"), D = Symbol.for("react.view_transition"), O = Symbol.for("react.client.reference"), k = p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, A = Object.prototype.hasOwnProperty, j = Array.isArray, M = console.createTask ? console.createTask : function() {
			return null;
		};
		p = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var N, P = {}, F = p.react_stack_bottom_frame.bind(p, o)(), I = M(a(o)), L = {};
		e.Fragment = g, e.jsx = function(e, t, n) {
			var r = 1e4 > k.recentlyCreatedOwnerStacks++;
			if (r) {
				var i = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = i;
			} else o = F;
			return u(e, t, n, !1, o, r ? M(a(e)) : I);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > k.recentlyCreatedOwnerStacks++;
			if (r) {
				var i = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = i;
			} else o = F;
			return u(e, t, n, !0, o, r ? M(a(e)) : I);
		};
	})();
})), a = (/* @__PURE__ */ t(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? r() : i();
})))();
function o({ variant: e = "primary", size: t = "md", isLoading: n = !1, children: r, onClick: i }) {
	return /* @__PURE__ */ a.jsx("button", {
		"data-variant": e,
		"data-size": t,
		disabled: n,
		onClick: i,
		style: {
			padding: t === "sm" ? "4px 12px" : t === "lg" ? "12px 24px" : "8px 16px",
			background: e === "primary" ? "#2563eb" : e === "secondary" ? "#e5e7eb" : "transparent",
			color: e === "primary" ? "#fff" : "#111",
			border: e === "ghost" ? "1px solid #d1d5db" : "none",
			borderRadius: 6,
			cursor: n ? "not-allowed" : "pointer",
			opacity: n ? .6 : 1
		},
		children: n ? "加载中..." : r
	});
}
// src/components/Input/Input.tsx
function s({ label: e, placeholder: t, error: n, size: r = "md", value: i, onChange: o }) {
	return /* @__PURE__ */ a.jsxs("div", {
		style: {
			display: "flex",
			flexDirection: "column",
			gap: 4
		},
		children: [
			e && /* @__PURE__ */ a.jsx("label", {
				style: {
					fontSize: 14,
					fontWeight: 500
				},
				children: e
			}),
			/* @__PURE__ */ a.jsx("input", {
				placeholder: t,
				value: i,
				onChange: o,
				style: {
					padding: r === "sm" ? "6px 10px" : r === "lg" ? "12px 14px" : "8px 12px",
					border: `1px solid ${n ? "#ef4444" : "#d1d5db"}`,
					borderRadius: 6,
					fontSize: 14,
					outline: "none"
				}
			}),
			n && /* @__PURE__ */ a.jsx("span", {
				style: {
					fontSize: 12,
					color: "#ef4444"
				},
				children: n
			})
		]
	});
}
// src/components/Accordion/Accordion.tsx
function c({ items: t, defaultOpenIndex: n = -1 }) {
	let [r, i] = e(n);
	return /* @__PURE__ */ a.jsx("div", {
		style: {
			border: "1px solid #e5e7eb",
			borderRadius: 8,
			overflow: "hidden"
		},
		children: t.map((e, n) => /* @__PURE__ */ a.jsxs("div", {
			style: { borderBottom: n < t.length - 1 ? "1px solid #e5e7eb" : "none" },
			children: [/* @__PURE__ */ a.jsxs("button", {
				onClick: () => i(r === n ? -1 : n),
				style: {
					width: "100%",
					padding: "12px 16px",
					textAlign: "left",
					background: r === n ? "#f9fafb" : "#fff",
					border: "none",
					cursor: "pointer",
					fontWeight: 500
				},
				children: [
					e.title,
					" ",
					r === n ? "▲" : "▼"
				]
			}), r === n && /* @__PURE__ */ a.jsx("div", {
				style: {
					padding: "12px 16px",
					background: "#fff"
				},
				children: e.content
			})]
		}, n))
	});
}
// src/components/Card/Card.tsx
function l({ image: e, title: t, price: n, onAction: r }) {
	return /* @__PURE__ */ a.jsxs("div", {
		style: {
			border: "1px solid #e5e7eb",
			borderRadius: 12,
			overflow: "hidden",
			width: 260
		},
		children: [/* @__PURE__ */ a.jsx("img", {
			src: e,
			alt: t,
			style: {
				width: "100%",
				height: 160,
				objectFit: "cover"
			}
		}), /* @__PURE__ */ a.jsxs("div", {
			style: { padding: 16 },
			children: [
				/* @__PURE__ */ a.jsx("h3", {
					style: {
						margin: "0 0 8px",
						fontSize: 16
					},
					children: t
				}),
				/* @__PURE__ */ a.jsx("p", {
					style: {
						margin: "0 0 12px",
						fontWeight: 700,
						color: "#2563eb"
					},
					children: n
				}),
				/* @__PURE__ */ a.jsx(o, {
					variant: "primary",
					size: "sm",
					onClick: r,
					children: "加入购物车"
				})
			]
		})]
	});
}
// src/components/Modal/Modal.tsx
function u({ open: e, title: t, children: n, onClose: r }) {
	return e ? /* @__PURE__ */ a.jsx("div", {
		style: {
			position: "fixed",
			inset: 0,
			background: "rgba(0,0,0,0.5)",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			zIndex: 1e3
		},
		onClick: r,
		children: /* @__PURE__ */ a.jsxs("div", {
			style: {
				background: "#fff",
				borderRadius: 12,
				padding: 24,
				minWidth: 320,
				maxWidth: 480
			},
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ a.jsxs("div", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					marginBottom: 16
				},
				children: [/* @__PURE__ */ a.jsx("h3", {
					style: { margin: 0 },
					children: t
				}), /* @__PURE__ */ a.jsx("button", {
					onClick: r,
					style: {
						background: "none",
						border: "none",
						fontSize: 20,
						cursor: "pointer"
					},
					children: "×"
				})]
			}), n]
		})
	}) : null;
}
export { c as Accordion, o as Button, l as Card, s as Input, u as Modal };
