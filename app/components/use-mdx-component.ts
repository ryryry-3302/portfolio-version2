import React from "react";
import ReactDOM from "react-dom";
import * as jsxRuntime from "react/jsx-runtime";

function getMDXComponent(
	code: string,
	globals: Record<string, unknown> = {},
): React.FC<Record<string, unknown>> {
	const scope = {
		React,
		ReactDOM,
		_jsx_runtime: jsxRuntime,
		...globals,
	};
	const fn = new Function(...Object.keys(scope), code);

	return fn(...Object.values(scope)).default;
}

export function useMDXComponent(code: string) {
	return React.useMemo(() => getMDXComponent(code), [code]);
}
