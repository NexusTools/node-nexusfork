type ArgMap = Record<string, any>;

type ArgWrapResult = [Function, string[]];

function stripComments(source: string): string {
    return source
        .replace(/\/\/.*$/gm, "")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\s=\s*[^,)]*(?:('(?:\\'|[^'\r\n])*'|"(?:\\"|[^"\r\n])*")|\s*=[^,)]*\))/g, "")
        .replace(/\s=\s*[^,)]*(?:('(?:\\'|[^'\r\n])*'|"(?:\\"|[^"\r\n])*"))/g, "");
}

function extractArgNames(func: Function): string[] {
    const source = Function.prototype.toString.call(func).replace(stripComments, "");
    const params = source.slice(source.indexOf("(") + 1, source.indexOf(")"));
    const match = params.match(/([^\s,]+)/g);
    return match ? match : [];
}

function mapArgs(func: Function, argMap: ArgMap, names: string[]): any[] {
    const mapper = new Function("argmap", (() => {
        const revNames = names.slice(0).reverse();
        let until = revNames.length;
        let source = "";
        let elseActive = false;

        if (until > 0) {
            for (const name of revNames) {
                source += elseActive ? "} else " : "";
                elseActive = true;
                source += `if (${JSON.stringify(name)} in argmap) {`;
                source += "return [";
                for (let index = 0; index < until; index++) {
                    if (index > 0) source += ",";
                    source += `argmap.${names[index]}`;
                }
                source += "];";
                until -= 1;
            }
            source += "} else {";
        }

        source += "return [];";
        for (let index = 0; index < names.length; index++) {
            if (index > 0) source += "}";
        }
        source += "}";
        return source;
    })());

    return mapper(argMap);
}

function wrap0(func: Function): ArgWrapResult {
    const names = extractArgNames(func);
    const mapper = function(argMap: ArgMap) {
        return func.apply(this, mapArgs(func, argMap, names));
    };
    return [mapper, names];
}

const argWrap = function(func: Function) {
    return wrap0(func)[0];
} as any;

argWrap.wrap0 = wrap0;
argWrap.names = extractArgNames;

export = argWrap;
