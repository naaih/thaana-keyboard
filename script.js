(function() {
    // map each qwerty key to the thaana equivalent.
    const keyMap = {
        "q": "\u07b0",
        "w": "\u0787",
        "e": "\u07ac",
        "r": "\u0783",
        "t": "\u078c",
        "y": "\u0794",
        "u": "\u07aa",
        "i": "\u07a8",
        "o": "\u07ae",
        "p": "\u0795",
        "\\": "\\",
        "a": "\u07a6",
        "s": "\u0790",
        "d": "\u078b",
        "f": "\u078a",
        "g": "\u078e",
        "h": "\u0780",
        "j": "\u0796",
        "k": "\u0786",
        "l": "\u078d",
        ";": "\u061b",
        "'": "'",
        "z": "\u0792",
        "x": "\xd7",
        "c": "\u0797",
        "v": "\u0788",
        "b": "\u0784",
        "n": "\u0782",
        "m": "\u0789",
        ",": "\u060c",
        ".": ".",
        "/": "/",

        "Q": "\u07a4",
        "W": "\u07a2",
        "E": "\u07ad",
        "R": "\u079c",
        "T": "\u0793",
        "Y": "\u07a0",
        "U": "\u07ab",
        "I": "\u07a9",
        "O": "\u07af",
        "P": "\xf7",
        "|": "|",
        "A": "\u07a7",
        "S": "\u0781",
        "D": "\u0791",
        "F": "\ufdf2",
        "G": "\u07a3",
        "H": "\u0799",
        "J": "\u079b",
        "K": "\u079a",
        "L": "\u0785",
        ":": ":",
        "\"": "\"",
        "Z": "\u07a1",
        "X": "\u0798",
        "C": "\u079d",
        "V": "\u07a5",
        "B": "\u079e",
        "N": "\u078f",
        "M": "\u079f",
        "?": "\u061f"
    };

    // convert strings in latin characters to thaana script.
    function toThaana(text) {
        if (!text) return "";
        return text
            .split("")
            .map(char => keyMap[char] !== undefined ? keyMap[char] : char)
            .join("");
    }

    document.addEventListener("input", function(event) {
        if (event.target.classList.contains("thaana")) {
            event.target.value = toThaana(event.target.value);
        }
    });
})();