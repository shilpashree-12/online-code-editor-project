const htmlCode = document.getElementById("html-code");
const cssCode = document.getElementById("css-code");
const jsCode = document.getElementById("js-code");
const output = document.getElementById("output");

function runCode() {
    const html = htmlCode.value;
    const css = "<style>" + cssCode.value + "</style>";
    const js = "<script>" + jsCode.value + "<\/script>";

    output.srcdoc = html + css + js;
}

htmlCode.addEventListener("input", runCode);
cssCode.addEventListener("input", runCode);
jsCode.addEventListener("input", runCode);