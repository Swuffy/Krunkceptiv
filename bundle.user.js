// ==UserScript==
// @name         Krunkceptiv
// @version      1.0.0
// @description  A krunker cheat
// @author       z3db0y
// @match        *://*.krunker.io/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=krunker.io
// @grant        none
// @run-at       document-start
// ==/UserScript==
(()=>{var S=(h,e)=>()=>(h&&(e=h(h=0)),e);var R,A=S(()=>{R=`<div id="Krunkceptiv">\r
    <div class="Krunkceptiv-nav">\r
        <img alt="Krunkceptiv Logo" class="Krunkceptiv-logo" src="https://files.catbox.moe/lc910x.png">\r
        <div class="Krunkceptiv-modules" id="Krunkceptiv-nav">\r
            <div class="combat" onclick="Krunkceptiv.toggleTab(event)"><span class="text">Combat</span></div>\r
            <div class="render" onclick="Krunkceptiv.toggleTab(event)"><span class="text">Render</span></div>\r
        </div>\r
    </div>\r
    <div id="Krunkceptiv-module-container">\r
        <div class="Krunkceptiv-module hidden">\r
            <div class="header combat" onmousedown="Krunkceptiv.dragTab(event)"><div class="text">Combat</div></div>\r
            <div class="body">\r
                <div class="section">\r
                    <div class="sectionTitle" id="Krunkceptiv.silentaim.enabled" onclick="\r
                        Krunkceptiv.toggle('silentaim.enabled');\r
                        this.classList.toggle('on');\r
                    " oncontextmenu="Krunkceptiv.toggleSection(this)">Silent Aim</div>\r
                    <div class="sectionBody">\r
                        <div class="toggle">\r
                            <label class="slid">\r
                                <input type="checkbox" id="Krunkceptiv.silentaim.fovcheck.enabled" onclick="Krunkceptiv.toggle('silentaim.fovcheck.enabled')">\r
                                <span></span>\r
                            </label>\r
                            FOV Check\r
                        </div>\r
                        <div class="select">\r
                            <div class="inner">\r
                                <div class="title" onclick="this.parentElement.parentElement.classList.toggle('open')">FOV Type -&nbsp;<span>Circle</span></div>\r
                                <div class="options" id="Krunkceptiv.silentaim.fovcheck.type" onclick="\r
                                    var children = Array.from(this.children);\r
                                    var childI = children.findIndex(x => x.isSameNode(event.target));\r
                                    if(childI === -1) return;\r
                                    \r
                                    for(let i = 0; i < children.length; i++) {\r
                                        if(childI == i) children[i].classList.add('selected');\r
                                        else children[i].classList.remove('selected');\r
                                    }\r
\r
                                    this.parentElement.children[0].children[0].textContent = event.target.textContent;\r
                                    Krunkceptiv.set('silentaim.fovcheck.type', childI);\r
                                ">\r
                                    <span class="selected">Circle</span>\r
                                    <span>Screen</span>\r
                                </div>\r
                            </div>\r
                        </div>\r
                        <div class="toggle">\r
                            <label class="slid">\r
                                <input type="checkbox" id="Krunkceptiv.silentaim.fovcheck.draw" onclick="Krunkceptiv.toggle('silentaim.fovcheck.draw')">\r
                                <span></span>\r
                            </label>\r
                            Draw FOV\r
                            <input type="color" id="Krunkceptiv.silentaim.fovcheck.color" oninput="Krunkceptiv.set('silentaim.fovcheck.color', this.value)">\r
                        </div>\r
                        <div class="range">\r
                            <span>FOV Size <span class="num" id="Krunkceptiv.silentaim.fovcheck.size$num">0</span></span>\r
                            <input type="range" id="Krunkceptiv.silentaim.fovcheck.size" min="0" max="1" step="0.01" oninput="\r
                                let text = document.getElementById(this.id + '$num');\r
                                text.textContent = this.value;\r
                                var min = this.min || 0;\r
                                var max = this.max || 100;\r
                                var percent = this.value / (max - min) * 100;\r
                                \r
                                this.style.backgroundImage = \`linear-gradient(90deg, var(--Krunkceptiv-accent) \${percent}%, #000 \${percent}%)\`;\r
                                Krunkceptiv.set('silentaim.fovcheck.size', parseFloat(this.value));\r
                            ">\r
                        </div>\r
                        <div class="range">\r
                            <span>FOV Line Thickness<span class="num" id="Krunkceptiv.silentaim.fovcheck.thickness$num">0</span></span>\r
                            <input type="range" id="Krunkceptiv.silentaim.fovcheck.thickness" min="0" max="10" step="1" oninput="\r
                                let text = document.getElementById(this.id + '$num');\r
                                text.textContent = this.value;\r
                                var min = this.min || 0;\r
                                var max = this.max || 100;\r
                                var percent = this.value / (max - min) * 100;\r
                                \r
                                this.style.backgroundImage = \`linear-gradient(90deg, var(--Krunkceptiv-accent) \${percent}%, #000 \${percent}%)\`;\r
                                Krunkceptiv.set('silentaim.fovcheck.thickness', parseFloat(this.value));\r
                            ">\r
                        </div>\r
                    </div>\r
                </div>\r
                <div class="section">\r
                    <div class="sectionTitle" id="Krunkceptiv.smoothaim.enabled" onclick="\r
                        Krunkceptiv.toggle('smoothaim.enabled');\r
                        this.classList.toggle('on');\r
                    " oncontextmenu="Krunkceptiv.toggleSection(this)">Smooth Aim</div>\r
                    <div class="sectionBody">\r
                        <div class="range">\r
                            <span>Smoothing X <span class="num" id="Krunkceptiv.smoothaim.x$num">0</span></span>\r
                            <input type="range" id="Krunkceptiv.smoothaim.x" min="0" max="1" step="0.01" oninput="\r
                                let text = document.getElementById(this.id + '$num');\r
                                text.textContent = this.value;\r
                                var min = this.min || 0;\r
                                var max = this.max || 100;\r
                                var percent = this.value / (max - min) * 100;\r
                                \r
                                this.style.backgroundImage = \`linear-gradient(90deg, var(--Krunkceptiv-accent) \${percent}%, #000 \${percent}%)\`;\r
                                Krunkceptiv.set('smoothaim.x', parseFloat(this.value));\r
                            ">\r
                        </div>\r
                        <div class="range">\r
                            <span>Smoothing Y <span class="num" id="Krunkceptiv.smoothaim.y$num">0</span></span>\r
                            <input type="range" id="Krunkceptiv.smoothaim.y" min="0" max="1" step="0.01" oninput="\r
                                let text = document.getElementById(this.id + '$num');\r
                                text.textContent = this.value;\r
                                var min = this.min || 0;\r
                                var max = this.max || 100;\r
                                var percent = this.value / (max - min) * 100;\r
                                \r
                                this.style.backgroundImage = \`linear-gradient(90deg, var(--Krunkceptiv-accent) \${percent}%, #000 \${percent}%)\`;\r
                                Krunkceptiv.set('smoothaim.y', parseFloat(this.value));\r
                            ">\r
                        </div>\r
                        <div class="toggle">\r
                            <label class="slid">\r
                                <input type="checkbox" id="Krunkceptiv.smoothaim.fovcheck.enabled" onclick="Krunkceptiv.toggle('smoothaim.fovcheck.enabled')">\r
                                <span></span>\r
                            </label>\r
                            FOV Check\r
                        </div>\r
                        <div class="select">\r
                            <div class="inner">\r
                                <div class="title" onclick="this.parentElement.parentElement.classList.toggle('open')">FOV Type -&nbsp;<span>Circle</span></div>\r
                                <div class="options" id="Krunkceptiv.smoothaim.fovcheck.type" onclick="\r
                                    var children = Array.from(this.children);\r
                                    var childI = children.findIndex(x => x.isSameNode(event.target));\r
                                    if(childI === -1) return;\r
                                    \r
                                    for(let i = 0; i < children.length; i++) {\r
                                        if(childI == i) children[i].classList.add('selected');\r
                                        else children[i].classList.remove('selected');\r
                                    }\r
\r
                                    this.parentElement.children[0].children[0].textContent = event.target.textContent;\r
                                    Krunkceptiv.set('smoothaim.fovcheck.type', childI);\r
                                ">\r
                                    <span class="selected">Circle</span>\r
                                    <span>Screen</span>\r
                                </div>\r
                            </div>\r
                        </div>\r
                        <div class="toggle">\r
                            <label class="slid">\r
                                <input type="checkbox" id="Krunkceptiv.smoothaim.fovcheck.draw" onclick="Krunkceptiv.toggle('smoothaim.fovcheck.draw')">\r
                                <span></span>\r
                            </label>\r
                            Draw FOV\r
                            <input type="color" id="Krunkceptiv.smoothaim.fovcheck.color" oninput="Krunkceptiv.set('smoothaim.fovcheck.color', this.value)">\r
                        </div>\r
                        <div class="range">\r
                            <span>FOV Size <span class="num" id="Krunkceptiv.smoothaim.fovcheck.size$num">0</span></span>\r
                            <input type="range" id="Krunkceptiv.smoothaim.fovcheck.size" min="0" max="1" step="0.01" oninput="\r
                                let text = document.getElementById(this.id + '$num');\r
                                text.textContent = this.value;\r
                                var min = this.min || 0;\r
                                var max = this.max || 100;\r
                                var percent = this.value / (max - min) * 100;\r
                                \r
                                this.style.backgroundImage = \`linear-gradient(90deg, var(--Krunkceptiv-accent) \${percent}%, #000 \${percent}%)\`;\r
                                Krunkceptiv.set('smoothaim.fovcheck.size', parseFloat(this.value));\r
                            ">\r
                        </div>\r
                        <div class="range">\r
                            <span>FOV Line Thickness<span class="num" id="Krunkceptiv.smoothaim.fovcheck.thickness$num">0</span></span>\r
                            <input type="range" id="Krunkceptiv.smoothaim.fovcheck.thickness" min="0" max="10" step="1" oninput="\r
                                let text = document.getElementById(this.id + '$num');\r
                                text.textContent = this.value;\r
                                var min = this.min || 0;\r
                                var max = this.max || 100;\r
                                var percent = this.value / (max - min) * 100;\r
                                \r
                                this.style.backgroundImage = \`linear-gradient(90deg, var(--Krunkceptiv-accent) \${percent}%, #000 \${percent}%)\`;\r
                                Krunkceptiv.set('smoothaim.fovcheck.thickness', parseFloat(this.value));\r
                            ">\r
                        </div>\r
                    </div>\r
                </div>\r
                <div class="section">\r
                    <div class="sectionTitle noarrow" id="Krunkceptiv.wallbangs" onclick="\r
                        Krunkceptiv.toggle('wallbangs');\r
                        this.classList.toggle('on');\r
                    ">Wallbangs</div>\r
                </div>\r
            </div>\r
        </div>\r
        <div class="Krunkceptiv-module hidden">\r
            <div class="header render" onmousedown="Krunkceptiv.dragTab(event)"><div class="text">Render</div></div>\r
            <div class="body">\r
                <div class="section">\r
                    <div class="sectionTitle" id="Krunkceptiv.esp.enabled" onclick="\r
                        Krunkceptiv.toggle('esp.enabled');\r
                        this.classList.toggle('on');\r
                    " oncontextmenu="Krunkceptiv.toggleSection(this)">ESP</div>\r
                    <div class="sectionBody">\r
                        <div class="toggle">\r
                            <label class="slid">\r
                                <input type="checkbox" id="Krunkceptiv.esp.boxes" onclick="Krunkceptiv.toggle('esp.boxes')">\r
                                <span></span>\r
                            </label>\r
                            Boxes\r
                            <input type="color" id="Krunkceptiv.esp.color" oninput="Krunkceptiv.set('esp.color', this.value)">\r
                        </div>\r
                        <div class="toggle">\r
                            <label class="slid">\r
                                <input type="checkbox" id="Krunkceptiv.esp.nametags" onclick="Krunkceptiv.toggle('esp.nametags')">\r
                                <span></span>\r
                            </label>\r
                            Nametags\r
                        </div>\r
                    </div>\r
                </div>\r
                <div class="section">\r
                    <div class="sectionTitle noarrow" id="Krunkceptiv.noAdsFov" onclick="\r
                        Krunkceptiv.toggle('noAdsFov');\r
                        this.classList.toggle('on');\r
                    ">No ADS FOV</div>\r
                </div>\r
                <div class="section">\r
                    <div class="sectionTitle" id="Krunkceptiv.tracers.enabled" onclick="\r
                        Krunkceptiv.toggle('tracers.enabled');\r
                        this.classList.toggle('on');\r
                    " oncontextmenu="Krunkceptiv.toggleSection(this)">Tracers</div>\r
                    <div class="sectionBody">\r
                        <div class="toggle">\r
                            Color\r
                            <input type="color" id="Krunkceptiv.tracers.color" oninput="Krunkceptiv.set('tracers.color', this.value)">\r
                        </div>\r
                        <div class="toggle">\r
                            <label class="slid">\r
                                <input type="checkbox" id="Krunkceptiv.tracers.visibleOnly" onclick="Krunkceptiv.toggle('tracers.visibleOnly')">\r
                                <span></span>\r
                            </label>\r
                            Visible only\r
                        </div>\r
                    </div>\r
                </div>\r
                <div class="section">\r
                    <div class="sectionTitle noarrow" id="Krunkceptiv.enemyClasses" onclick="\r
                        Krunkceptiv.toggle('enemyClasses');\r
                        this.classList.toggle('on');\r
                    ">Enemy Classes (Comp)</div>\r
                </div>\r
            </div>\r
        </div>\r
        <div class="Krunkceptiv-module">\r
            <div class="header info" onmousedown="Krunkceptiv.dragTab(event)"><div class="text">Info</div></div>\r
            <div class="body">\r
                <div class="text">\r
                    Welcome to Krunkceptiv!\r
                    <br>\r
                    Cheat made by <a href="https://z3db0y.com">@zedboy</a>, skidded by Swuffy because why not?\r
                    <br><br>\r
                    UI inspired by LiquidBounce\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
</div>\r
<style>\r
    @import url(https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;900&display=swap);\r
    @import url(https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200);\r
\r
    :root {\r
        --Krunkceptiv-accent: #5900ff;\r
    }\r
\r
    #Krunkceptiv * {\r
        font-family: "Montserrat", sans-serif;\r
    }\r
\r
    #Krunkceptiv {\r
        position: fixed;\r
        top: 0;\r
        left: 0;\r
        width: 100%;\r
        height: 100%;\r
        background: #0003;\r
        z-index: 20;\r
        backdrop-filter: blur(10px);\r
        transform: backdrop-filter 10s;\r
    }\r
\r
    .Krunkceptiv-logo {\r
        margin: 15px;\r
        width: 200px;\r
    }\r
\r
    .Krunkceptiv-modules {\r
        padding: 0;\r
        background: #0007;\r
        display: flex;\r
        flex-direction: column;\r
        width: fit-content;\r
        min-width: 300px;\r
        overflow: hidden;\r
        border-radius: 8px;\r
        margin: 15px;\r
    }\r
\r
    .Krunkceptiv-modules > div, .Krunkceptiv-modules .text {\r
        color: #fff;\r
    }\r
\r
    .Krunkceptiv-modules .text {\r
        padding: 10px 20px;\r
        font-size: 18px;\r
        font-weight: 600;\r
        width: 100%;\r
        transition: .5s;\r
    }\r
\r
    .Krunkceptiv-modules > div {\r
        display: flex;\r
        align-items: center;\r
    }\r
\r
    .Krunkceptiv-modules > div::before {\r
        font-family: 'Material Symbols Outlined';\r
        padding: 7px 15px;\r
        font-size: 24px;\r
        background: #000A;\r
        transition: .5s;\r
    }\r
\r
    .Krunkceptiv-modules > div.open::before {\r
        color: var(--Krunkceptiv-accent);\r
    }\r
\r
    .Krunkceptiv-modules .combat::before {\r
        content: 'swords';\r
    }\r
\r
    .Krunkceptiv-modules .render::before {\r
        content: 'visibility';\r
    }\r
\r
    .Krunkceptiv-modules > div:hover {\r
        cursor: pointer;\r
    }\r
\r
    .Krunkceptiv-modules > div:hover::before {\r
        color: var(--Krunkceptiv-accent);\r
    }\r
\r
    .Krunkceptiv-modules > div:hover .text {\r
        background: var(--Krunkceptiv-accent);\r
    }\r
\r
    .Krunkceptiv-module {\r
        position: absolute;\r
        top: 50%;\r
        left: 50%;\r
        transform: translate(-50%, 0);\r
        transition: opacity .5s;\r
    }\r
\r
    .Krunkceptiv-module.hidden {\r
        opacity: 0;\r
        pointer-events: none;\r
    }\r
\r
    .Krunkceptiv-module {\r
        display: flex;\r
        flex-direction: column;\r
        border-radius: 8px;\r
        overflow: hidden;\r
    }\r
\r
    .Krunkceptiv-module .header, .Krunkceptiv-module .header .text, .Krunkceptiv-module .header .minimize {\r
        color: #fff;\r
    }\r
\r
    .Krunkceptiv-module .header .minimize {\r
        font-size: 24px;\r
        font-weight: 900;\r
        padding: 8px 10px;\r
    }\r
\r
    .Krunkceptiv-module .header {\r
        display: flex;\r
        align-items: center;\r
        background: #000A;\r
        border-bottom: 4px solid var(--Krunkceptiv-accent);\r
        min-width: 300px;\r
    }\r
\r
    .Krunkceptiv-module .header::before {\r
        font-family: 'Material Symbols Outlined';\r
        padding: 7px 15px;\r
        font-size: 24px;\r
    }\r
\r
    .Krunkceptiv-module .combat::before {\r
        content: 'swords';\r
    }\r
\r
    .Krunkceptiv-module .render::before {\r
        content: 'visibility';\r
    }\r
\r
    .Krunkceptiv-module .info::before {\r
        content: 'finance';\r
    }\r
\r
    .Krunkceptiv-module .header .text {\r
        padding: 10px 20px;\r
        font-size: 18px;\r
        font-weight: 600;\r
        width: 100%;\r
        transition: .5s;\r
    }\r
\r
\r
    .Krunkceptiv-module .body .text {\r
        background: #0007;\r
        color: #fff;\r
        padding: 20px;\r
        text-align: center;\r
        backdrop-filter: blur(20px);\r
    }\r
\r
    #Krunkceptiv a {\r
        color: var(--Krunkceptiv-accent);\r
        text-shadow: 0 0 1px #fff;\r
    }\r
\r
    .Krunkceptiv-module .sectionTitle {\r
        display: flex;\r
        justify-content: center;\r
        align-items: center;\r
        color: #fff;\r
        padding: 20px;\r
        background: #0005;\r
        transition: color .5s;\r
        cursor: pointer;\r
    }\r
\r
    .Krunkceptiv-module .sectionTitle.on {\r
        color: var(--Krunkceptiv-accent);\r
    }\r
\r
    .Krunkceptiv-module .sectionTitle::after {\r
        content: '>';\r
        margin-left: auto;\r
        font-family: consolas;\r
        color: #fff;\r
        transition: .3s;\r
    }\r
\r
    .Krunkceptiv-module .sectionTitle.noarrow::after {\r
        content: '';\r
    }\r
\r
    .Krunkceptiv-module .section.open .sectionTitle::after {\r
        transform: rotate(90deg);\r
    }\r
\r
    .Krunkceptiv-module .sectionBody {\r
        transition: .3s ease;\r
        max-height: 0px;\r
        pointer-events: none;\r
        opacity: 0;\r
    }\r
\r
    .Krunkceptiv-module .section.open .sectionBody {\r
        max-height: 1000px;\r
        opacity: 1;\r
        pointer-events: all;\r
    }\r
\r
    .Krunkceptiv-module .section .toggle, .Krunkceptiv-module .section .range, .Krunkceptiv-module .section .select {\r
        background: #000A;\r
        padding: 10px;\r
        color: #fff;\r
        border-left: 4px solid var(--Krunkceptiv-accent);\r
        display: flex;\r
    }\r
\r
    .Krunkceptiv-module .section .range {\r
        flex-direction: column;\r
    }\r
\r
    .Krunkceptiv-module .section .select {\r
        padding: 0;\r
    }\r
\r
    .Krunkceptiv-module .section .select .inner {\r
        display: flex;\r
        flex-direction: column;\r
        border-radius: 8px;\r
        overflow: hidden;\r
        margin: 10px;\r
        width: 100%;\r
    }\r
\r
    .Krunkceptiv-module .section .range span {\r
        color: #fff;\r
        display: flex;\r
    }\r
\r
    .Krunkceptiv-module .section .select * {\r
        color: #fff;\r
        cursor: pointer;\r
    }\r
\r
    .Krunkceptiv-module .section .select .options {\r
        display: flex;\r
        flex-direction: column;\r
        max-height: 0px;\r
        transition: .3s;\r
    }\r
\r
    .Krunkceptiv-module .section .select .title::after {\r
        content: '>';\r
        margin-left: auto;\r
        transition: .3s;\r
        transform: rotate(90deg);\r
        font-family: consolas;\r
    }\r
\r
    .Krunkceptiv-module .section .select.open .title::after {\r
        transform: rotate(-90deg);\r
    }\r
\r
    .Krunkceptiv-module .section .select.open .options {\r
        max-height: 1000px;\r
    }\r
\r
    .Krunkceptiv-module .section .select .title, .Krunkceptiv-module .section .select .options * {\r
        padding: 10px;\r
        background: #0005;\r
        transition: .3s;\r
    }\r
\r
    .Krunkceptiv-module .section .select .options .selected {\r
        color: var(--Krunkceptiv-accent);\r
    }\r
\r
    .Krunkceptiv-module .section .select .title {\r
        background: var(--Krunkceptiv-accent);\r
        display: flex;\r
    }\r
\r
    .Krunkceptiv-module .section .range span.num {\r
        margin-left: auto;\r
    }\r
\r
    .Krunkceptiv-module .section .range input[type=range] {\r
        margin-top: 15px;\r
        height: 3px;\r
        -webkit-appearance: none;\r
        appearance: none;\r
    }\r
\r
    .Krunkceptiv-module .section .range input[type=range]::-webkit-slider-thumb {\r
        -webkit-appearance: none;\r
        appearance: none;\r
        width: 15px;\r
        height: 15px;\r
        border-radius: 50%;\r
        background: var(--Krunkceptiv-accent);\r
    }\r
\r
    .Krunkceptiv-module .section .toggle .slid {\r
        width: 25px;\r
        margin-right: 15px;\r
        display: flex;\r
        align-items: center;\r
        cursor: pointer;\r
    }\r
\r
    .Krunkceptiv-module .section .toggle .slid span {\r
        width: 100%;\r
        height: 50%;\r
        background-color: #fff;\r
        border-radius: 10px;\r
        position: relative;\r
        background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5));\r
    }\r
\r
    .Krunkceptiv-module .section .toggle .slid span::after {\r
        content: '';\r
        width: 15px;\r
        height: 15px;\r
        background: #fff;\r
        position: absolute;\r
        top: 50%;\r
        transform: translate(0, -50%);\r
        border-radius: 50%;\r
        transition: .3s;\r
    }\r
\r
    .Krunkceptiv-module .section .toggle .slid input {\r
        position: absolute;\r
        visibility: hidden;\r
    }\r
\r
    .Krunkceptiv-module .section .toggle .slid input:checked + span {\r
        background-color: var(--Krunkceptiv-accent);\r
    }\r
\r
    .Krunkceptiv-module .section .toggle .slid input:checked + span::after {\r
        transform: translate(10px, -50%);\r
        background: var(--Krunkceptiv-accent);\r
    }\r
\r
    .Krunkceptiv-module .section .toggle input[type=color] {\r
        margin-left: auto;\r
        height: 20px;\r
        width: 20px;\r
        border: 1px solid var(--Krunkceptiv-accent);\r
        border-radius: 0;\r
        margin-top: 0;\r
    }\r
</style>`});var z,_=S(()=>{z={menuBind:"Insert"}});function X(h){let e=h instanceof Uint8Array?h:new Uint8Array(h),t=new DataView(e.buffer,e.byteOffset,e.byteLength),i=new TextDecoder,n=0,s=d=>{if(n+d>e.length)throw new RangeError("Incomplete MessagePack value")},o=d=>{s(d);let c=e.subarray(n,n+d);return n+=d,c},l=d=>i.decode(o(d)),u=d=>{let c=new Array(d);for(let x=0;x<d;x++)c[x]=E();return c},p=d=>{let c={};for(let x=0;x<d;x++)c[String(E())]=E();return c},v=()=>{s(8);let d=t.getUint32(n),c=t.getUint32(n+4);return n+=8,d*4294967296+c},b=()=>{s(8);let d=t.getInt32(n),c=t.getUint32(n+4);return n+=8,d*4294967296+c},g=d=>(s(d+1),{type:t.getInt8(n++),data:o(d)});function E(){s(1);let d=e[n++];if(d<=127)return d;if(d>=224)return d-256;if((d&224)===160)return l(d&31);if((d&240)===144)return u(d&15);if((d&240)===128)return p(d&15);switch(d){case 192:return null;case 194:return!1;case 195:return!0;case 196:return s(1),o(e[n++]);case 197:s(2);{let c=t.getUint16(n);return n+=2,o(c)}case 198:s(4);{let c=t.getUint32(n);return n+=4,o(c)}case 199:return s(1),g(e[n++]);case 200:s(2);{let c=t.getUint16(n);return n+=2,g(c)}case 201:s(4);{let c=t.getUint32(n);return n+=4,g(c)}case 202:s(4);{let c=t.getFloat32(n);return n+=4,c}case 203:s(8);{let c=t.getFloat64(n);return n+=8,c}case 204:return s(1),e[n++];case 205:s(2);{let c=t.getUint16(n);return n+=2,c}case 206:s(4);{let c=t.getUint32(n);return n+=4,c}case 207:return v();case 208:return s(1),t.getInt8(n++);case 209:s(2);{let c=t.getInt16(n);return n+=2,c}case 210:s(4);{let c=t.getInt32(n);return n+=4,c}case 211:return b();case 212:return g(1);case 213:return g(2);case 214:return g(4);case 215:return g(8);case 216:return g(16);case 217:return s(1),l(e[n++]);case 218:s(2);{let c=t.getUint16(n);return n+=2,l(c)}case 219:s(4);{let c=t.getUint32(n);return n+=4,l(c)}case 220:s(2);{let c=t.getUint16(n);return n+=2,u(c)}case 221:s(4);{let c=t.getUint32(n);return n+=4,u(c)}case 222:s(2);{let c=t.getUint16(n);return n+=2,p(c)}case 223:s(4);{let c=t.getUint32(n);return n+=4,p(c)}default:throw new TypeError(`Unsupported MessagePack prefix: ${d}`)}}return E()}function J(h){if(Array.isArray(h)){if(h[0]==="cd"&&h[1]&&typeof h[1]=="object"){for(let e of Object.keys(I))delete I[e];Object.assign(I,h[1])}else if(h[0]==="cda"){let e=h[1];if(e==null)return;h[2]?I[e]=h[2]:delete I[e]}}}function Q(h){let e=t=>{if(!(t instanceof ArrayBuffer)||t.byteLength===0)return;let i=t.byteLength>2?[t.byteLength-2,t.byteLength]:[t.byteLength];for(let n of i)try{let s=X(new Uint8Array(t,0,n));J(s);return}catch{}};h?.data instanceof ArrayBuffer?e(h.data):typeof Blob<"u"&&h?.data instanceof Blob&&h.data.arrayBuffer().then(e).catch(()=>{})}var C,q,G,I,O,j,N=S(()=>{A();_();C="data-krunkceptiv-class-revealed",q=["Triggerman","Hunter","Run N Gun","Spray N Pray","Vince","Detective","Marksman","Rocketeer","Agent","Runner","Deagler","Bowman","Commando","Trooper","Survivor","Infiltrator"],G=["icon_2","icon_1","icon_4","icon_7","icon_6","icon_5","icon_8","icon_9","icon_10","icon_0","icon_11","icon_14","icon_15","icon_19","icon_20","icon_29"],I={};(function(){let e=window;if(e.__krunkceptivClassSocketHooked||!e.WebSocket)return;e.__krunkceptivClassSocketHooked=!0;let t=e.WebSocket,i=function(n,s){let o=s!==void 0?new t(n,s):new t(n);return o.addEventListener("message",Q),o};i.prototype=t.prototype,i.CONNECTING=t.CONNECTING,i.OPEN=t.OPEN,i.CLOSING=t.CLOSING,i.CLOSED=t.CLOSED,e.WebSocket=i})();O=class{overlay;game;controls;renderer;THREE;config;aimbotTarget;me;canBeSeenKey;ctx;canBeSeen=Symbol("canBeSeen");inputsHooked=Symbol("inputsHooked");adsFovHooked=Symbol("adsFovHooked");gameRenderHooked=Symbol("gameRenderHooked");tracerLine=Symbol("tracerLine");lastObjectLength;lastWallbangs;inputs;constructor(e){let t={};try{t=JSON.parse(localStorage.Krunkceptiv)}catch{}this.config=this.deepMerge({esp:{enabled:!1,boxes:!1,nametags:!1,color:"#ffffff"},wallbangs:!1,noAdsFov:!1,enemyClasses:!1,silentaim:{enabled:!1,fovcheck:{enabled:!1,draw:!1,type:0,size:.5,color:"#ffffff",thickness:2}},smoothaim:{enabled:!1,x:.5,y:.5,fovcheck:{enabled:!1,draw:!1,type:0,size:.5,color:"#ffffff",thickness:2}},tracers:{enabled:!1,color:"#ffffff",visibleOnly:!1},tabPositions:{},openTabs:[],openSections:[]},t),this.overlay=e,this.ctx=this.overlay.canvas.getContext("2d"),e.render=new Proxy(e.render,{apply:(a,r,m)=>{if(this.game=m[1],this.controls=m[2],this.renderer=m[3],this.THREE=m[3].THREE,this.me=m[4],m[3][this.adsFovHooked]||(m[3][this.adsFovHooked]=!0,m[3].adsFov=new Proxy(m[3].adsFov,{get:(f,y)=>{let K=parseInt(y.toString());return isNaN(K)?f[y]:K>=0&&K<f.length&&this.config.noAdsFov?0:f[y]}})),m[3][this.gameRenderHooked]||(m[3][this.gameRenderHooked]=!0,m[3].renderer.render=new Proxy(m[3].renderer.render,{apply:(f,y,K)=>{let w=f.apply(y,K);return this.gameFrame(),w}})),!this.canBeSeenKey&&this.me){let f=Object.keys(this.me);this.canBeSeenKey=f[f.indexOf("propID")+1]}if(this.me&&!this.me[this.inputsHooked]){this.me[this.inputsHooked]=!0;let f=Object.keys(this.me),y=f[f.indexOf("resetMeleeAnim")+1];this.me[y]=new Proxy(this.me[y],{apply:(K,w,L)=>(this.inputs=L[0],this.inputTick(),K.apply(w,L))})}let k=a.apply(r,m);return this.overlayFrame(),k}}),window.Krunkceptiv={get:(a,r)=>{r||(r=this.config);let m=a.split(".");return m.length==1?r[a]:window.Krunkceptiv.get(m.slice(1).join("."),r[m[0]])},set:(a,r,m)=>{m||(m=this.config);let k=a.split(".");if(k.length==1)m[a]=r,this.saveConfig();else return window.Krunkceptiv.set(k.slice(1).join("."),r,m[k[0]])},toggle:(a,r)=>{r||(r=this.config);let m=a.split(".");if(m.length==1)r[a]=!r[a],this.saveConfig();else return window.Krunkceptiv.toggle(m.slice(1).join("."),r[m[0]])},dragTab:a=>{if(a.target.classList.contains("minimize"))return;let r=a.target.parentElement;r&&r?.classList.contains("header")&&(r=r?.parentElement);let m=r?.parentElement,k=r?.getBoundingClientRect();if(!r||!k||!m)return;let f={x:a.clientX-k.left-k.width/2,y:a.clientY-k.top},y=w=>{if(!r||!m)return;let L=w.clientX-f.x,F=w.clientY-f.y;this.config.tabPositions[Array.from(m.children).findIndex(W=>W.isSameNode(r))]=[L,F],this.saveConfig(),r.style.left=L+"px",r.style.top=F+"px"},K=w=>{document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",K)};document.addEventListener("mousemove",y),document.addEventListener("mouseup",K)},toggleSection:a=>{a.parentElement?.classList.toggle("open"),this.config.openSections.includes(a.id)?this.config.openSections.splice(this.config.openSections.indexOf(a.id),1):this.config.openSections.push(a.id),this.saveConfig()},toggleTab:a=>{let r=a.target.parentElement;if(!r)return;let m=r.parentElement;if(!m)return;let k=Array.from(m.children).findIndex(y=>y.isSameNode(r)),f=document.getElementById("Krunkceptiv-module-container");f&&(this.config.openTabs.includes(k)?(this.config.openTabs.splice(this.config.openTabs.indexOf(k),1),this.saveConfig(),f.children[k].classList.add("hidden"),r.classList.remove("open")):(this.config.openTabs.push(k),this.saveConfig(),f.children[k].classList.remove("hidden"),r.classList.add("open")))}};let i=document.createElement("div");i.innerHTML=R,document.body.insertAdjacentElement("afterbegin",i);let n=document.getElementById("Krunkceptiv");n&&(n.style.transition=".5s",n.style.opacity="0",n.style.pointerEvents="none"),document.addEventListener("keydown",a=>{a.key===z.menuBind&&n&&(n.style.opacity==="0"?(n.style.opacity="1",n.style.pointerEvents="all"):(n.style.opacity="0",n.style.pointerEvents="none"))});let s=document.getElementById("Krunkceptiv-module-container");if(s)for(let a=0;a<s.children.length;a++){let r=s.children[a];this.config.tabPositions[a]&&(r.style.left=this.config.tabPositions[a][0]+"px",r.style.top=this.config.tabPositions[a][1]+"px"),this.config.openTabs.includes(a)&&r.classList.remove("hidden")}let o=document.getElementById("Krunkceptiv-nav");if(o)for(let a=0;a<o.children.length;a++){let r=o.children[a];this.config.openTabs.includes(a)&&r.classList.add("open")}for(let a=0;a<this.config.openSections.length;a++){let r=this.config.openSections[a];document.getElementById(r)?.parentElement?.classList.add("open")}if(this.config.esp.enabled&&document.getElementById("Krunkceptiv.esp.enabled")?.classList.add("on"),this.config.esp.boxes){let a=document.getElementById("Krunkceptiv.esp.boxes");a&&(a.checked=!0)}if(this.config.esp.nametags){let a=document.getElementById("Krunkceptiv.esp.nametags");a&&(a.checked=!0)}let l=document.getElementById("Krunkceptiv.esp.color");l&&(l.value=this.config.esp.color),this.config.noAdsFov&&document.getElementById("Krunkceptiv.noAdsFov")?.classList.add("on"),this.config.tracers.enabled&&document.getElementById("Krunkceptiv.tracers.enabled")?.classList.add("on");let u=document.getElementById("Krunkceptiv.tracers.color");u&&(u.value=this.config.tracers.color);let p=document.getElementById("Krunkceptiv.tracers.visibleOnly");p&&this.config.tracers.visibleOnly&&(p.checked=!0),this.config.silentaim.enabled&&document.getElementById("Krunkceptiv.silentaim.enabled")?.classList.add("on");let v=document.getElementById("Krunkceptiv.silentaim.fovcheck.enabled");v&&this.config.silentaim.fovcheck.enabled&&(v.checked=!0),document.getElementById("Krunkceptiv.silentaim.fovcheck.type")?.children[this.config.silentaim.fovcheck.type]?.dispatchEvent(new Event("click",{bubbles:!0}));let b=document.getElementById("Krunkceptiv.silentaim.fovcheck.draw");b&&this.config.silentaim.fovcheck.draw&&(b.checked=!0);let g=document.getElementById("Krunkceptiv.silentaim.fovcheck.color");g&&(g.value=this.config.silentaim.fovcheck.color);let E=document.getElementById("Krunkceptiv.silentaim.fovcheck.size");E&&(E.value=this.config.silentaim.fovcheck.size.toString(),E.dispatchEvent(new Event("input")));let d=document.getElementById("Krunkceptiv.silentaim.fovcheck.thickness");d&&(d.value=this.config.silentaim.fovcheck.thickness.toString(),d.dispatchEvent(new Event("input"))),this.config.smoothaim.enabled&&document.getElementById("Krunkceptiv.smoothaim.enabled")?.classList.add("on");let c=document.getElementById("Krunkceptiv.smoothaim.x");c&&(c.value=this.config.smoothaim.x.toString(),c.dispatchEvent(new Event("input")));let x=document.getElementById("Krunkceptiv.smoothaim.y");x&&(x.value=this.config.smoothaim.y.toString(),x.dispatchEvent(new Event("input")));let M=document.getElementById("Krunkceptiv.smoothaim.fovcheck.enabled");M&&this.config.smoothaim.fovcheck.enabled&&(M.checked=!0),document.getElementById("Krunkceptiv.smoothaim.fovcheck.type")?.children[this.config.smoothaim.fovcheck.type]?.dispatchEvent(new Event("click",{bubbles:!0}));let H=document.getElementById("Krunkceptiv.smoothaim.fovcheck.draw");H&&this.config.smoothaim.fovcheck.draw&&(H.checked=!0);let P=document.getElementById("Krunkceptiv.smoothaim.fovcheck.color");P&&(P.value=this.config.smoothaim.fovcheck.color);let T=document.getElementById("Krunkceptiv.smoothaim.fovcheck.size");T&&(T.value=this.config.smoothaim.fovcheck.size.toString(),T.dispatchEvent(new Event("input")));let B=document.getElementById("Krunkceptiv.smoothaim.fovcheck.thickness");B&&(B.value=this.config.smoothaim.fovcheck.thickness.toString(),B.dispatchEvent(new Event("input"))),this.config.wallbangs&&document.getElementById("Krunkceptiv.wallbangs")?.classList.add("on"),this.config.enemyClasses&&document.getElementById("Krunkceptiv.enemyClasses")?.classList.add("on"),this.initEnemyClassReveal()}saveConfig(){localStorage.Krunkceptiv=JSON.stringify(this.config)}deepMerge(e,t){if(!e||!t)return t||e;for(let i in t)typeof t[i]=="object"&&t[i]?(e[i]||(e[i]=Array.isArray(t[i])?[]:{}),this.deepMerge(e[i],t[i])):e[i]=t[i];return e}inFrustum(e){if(!this.renderer)return!1;let t=this.renderer.frustum.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}screenPos(e,t=0){return this.renderer?(e=e.clone(),e.y+=t,e.project(this.renderer.camera),e.x=(e.x+1)*.5*this.overlay.canvas.width,e.y=-(e.y-1)*.5*this.overlay.canvas.height,e):e.clone()}normalize(e){return(e+Math.PI)%(Math.PI*2)-Math.PI}esp(e){if(!this.ctx||!this.config.esp.enabled||e.isYou||!e.active||!e.objInstances||!this.inFrustum(e.objInstances?.position)||this.me?.team&&this.me.team===e.team)return;let t=this.screenPos(e.objInstances.position),i=this.screenPos(e.objInstances.position,e.height),n=this.screenPos(e.objInstances.position,e.height-e.crouchVal*3),s=~~(t.y-n.y),o=~~(t.y-i.y)*.6;this.ctx.save(),this.config.esp.boxes&&(this.ctx.lineWidth=3,this.ctx.strokeStyle="#000000",this.ctx.strokeRect(n.x-o/2,n.y,o,s),this.ctx.lineWidth=2,this.ctx.strokeStyle=this.config.esp.color,this.ctx.strokeRect(n.x-o/2,n.y,o,s)),this.ctx.restore()}anglesTo(e,t,i){return[Math.atan2(e.x-t.x,e.z-t.z),Math.atan2(t.y-e.y,Math.hypot(e.x-t.x,e.z-t.z))-(i||0)]}aimbot(e){let t=this.me?.objInstances?.position.clone(),i=e.player.objInstances?.position.clone();if(!this.me||!t||!i||!this.controls)return;t.y+=this.me.height,i.y+=e.player.height-e.player.crouchVal*3+.5;let n=this.anglesTo(t,i,this.me.recoilAnimY*.3);if(this.me.didShoot&&(this.inputs[5]=0),this.config.silentaim.enabled&&(!this.config.silentaim.fovcheck.enabled||this.inFOV(e.player,this.config.silentaim.fovcheck.type,this.config.silentaim.fovcheck.size))&&this.inputs[5]&&!this.me.didShoot&&(this.inputs[3]=n[0]*1e3,this.inputs[2]=n[1]*1e3),this.config.smoothaim.enabled&&(!this.config.smoothaim.fovcheck.enabled||this.inFOV(e.player,this.config.smoothaim.fovcheck.type,this.config.smoothaim.fovcheck.size))){let s=this.normalize(n[0]-this.normalize(this.controls.object.rotation.y)),o=this.normalize(n[1]-this.normalize(this.controls.pchObjc.rotation.x)),l=Math.min(.1-this.config.smoothaim.x/10,Math.abs(s)),u=Math.min(.1-this.config.smoothaim.y/10,Math.abs(o));s<0&&(l*=-1),o<0&&(u*=-1),this.controls.object.rotation.y+=l,this.controls.pchObjc.rotation.x+=u}}aimbotCalc(e,t){if(!this.me?.objInstances||!e.active||!e.objInstances||!e.canBeSeen||this.me.team&&this.me.team===e.team)return t;let i=this.me?.objInstances?.position.distanceTo(e.objInstances?.position),n=t?i>t.maxDistance?i:t.maxDistance:i,s=this.me.health,o=t?s>t.maxHealth?s:t.maxHealth:s,l=0;this.config.silentaim.enabled&&(!this.config.silentaim.fovcheck.enabled||this.inFOV(e,this.config.silentaim.fovcheck.type,this.config.silentaim.fovcheck.size))&&l++,this.config.smoothaim.enabled&&(!this.config.smoothaim.fovcheck.enabled||this.inFOV(e,this.config.smoothaim.fovcheck.type,this.config.smoothaim.fovcheck.size))&&l++;let u=t?t.fovCount:0;if(l>u&&l>0)return{player:e,distance:i,fovCount:l,health:s,maxDistance:n,maxHealth:o};if(l==u&&l>0){let p=t?1-t.distance/n:-1,v=1-i/n;if(v>p)return{player:e,distance:i,maxDistance:n,health:s,maxHealth:o,fovCount:l};if(v==p){let b=t?1-t.health/o:-1;if(1-s/o>b)return{player:e,distance:i,health:s,maxDistance:n,maxHealth:o,fovCount:l}}}return t}inFOV(e,t,i){return t==0&&e.objInstances?this.inFrustum(e.objInstances.position)&&(()=>{let n=this.screenPos(e.objInstances.position),s=this.screenPos(e.objInstances.position,e.height),o=this.screenPos(e.objInstances.position,e.height-e.crouchVal*3),l=~~(n.y-s.y)*.6,u={min:{x:n.x-l/2,y:o.y},max:{x:n.x+l/2,y:n.y}},p={x:this.overlay.canvas.width/2,y:this.overlay.canvas.height/2},v=Math.min(window.innerHeight,window.innerWidth)*i*.5,b=u.min.x>p.x?u.min.x:p.x>u.max.x?u.max.x:p.x,g=u.min.y>p.y?u.min.y:p.y>u.max.y?u.max.y:p.y;return v**2>=(p.x-b)**2+(p.y-g)**2})():t==1&&e.objInstances?this.inFrustum(e.objInstances.position):!1}drawFOV(e){if(this.ctx&&e.type==0){let t=Math.min(window.innerHeight,window.innerWidth)*e.size*.5;this.ctx.save(),this.ctx.strokeStyle=e.color,this.ctx.lineWidth=e.thickness,this.ctx.beginPath(),this.ctx.arc(this.overlay.canvas.width/2,this.overlay.canvas.height/2,t,0,2*Math.PI),this.ctx.stroke(),this.ctx.closePath(),this.ctx.restore()}}tracerLines=[];tracers(e,t){if(!this.renderer)return;let i=this.tracerLines.find(s=>s.playerId==e.id);if((!e.active||this.me?.team&&this.me.team===e.team)&&i&&(this.renderer.scene.remove(i.object),this.tracerLines.splice(this.tracerLines.indexOf(i),1),i=null),!this.controls||!this.THREE||!e.active||e.isYou||this.me?.team&&this.me.team===e.team||!e.objInstances)return;let n=[t,e.objInstances.position.clone()];i||(i={playerId:e.id,object:new this.THREE.Line},i.object.frustumCulled=!1,i.object.depthTest=!1,this.renderer.scene.add(i.object),this.tracerLines.push(i)),i.object.visible=this.config.tracers.visibleOnly?e.canBeSeen:!0,i.object.geometry.setFromPoints(n),i.object.material.color.set(this.config.tracers.color),i.object.material.needsUpdate=!0}gameFrame(){if(!this.game||!this.renderer||!this.controls||!this.THREE)return;let e=this.game?.players.list,t=[...this.tracerLines],i=this.controls.object.position.clone(),n=new this.THREE.Vector3(0,0,0);if(this.renderer.camera.getWorldDirection(n),i.add(n),this.config.tracers.enabled)for(let s=0;s<e.length;s++)this.tracers(e[s],i),t.splice(t.findIndex(o=>o.playerId==e[s].id),1);for(let s=0;s<t.length;s++)this.tracerLines.splice(this.tracerLines.indexOf(t[s]),1),this.renderer?.scene.remove(t[s].object)}overlayFrame(){if(!this.game)return;this.me||(this.lastWallbangs=!this.lastWallbangs);let e=this.game.players.list,t=null,i=this.game.map.manager.objects;if(this.lastObjectLength!=i.length||this.lastWallbangs!==this.config.wallbangs)for(let n=0;n<i.length;n++)i[n].penetrable&&(i[n].transparent=this.config.wallbangs);this.lastObjectLength=i.length,this.lastWallbangs=this.config.wallbangs;for(let n=0;n<e.length;n++){let s=e[n];try{Object.defineProperty(s,"canBeSeen",{get:()=>s[this.canBeSeen],set:o=>s[this.canBeSeen]=o}),this.canBeSeenKey&&Object.defineProperty(s,this.canBeSeenKey,{get:()=>this.config.esp.enabled&&this.config.esp.nametags?!0:s[this.canBeSeen],set:o=>s[this.canBeSeen]=o})}catch{}this.esp(s),t=this.aimbotCalc(s,t)}this.aimbotTarget=t,this.config.silentaim.enabled&&this.config.silentaim.fovcheck.enabled&&this.config.silentaim.fovcheck.draw&&this.drawFOV(this.config.silentaim.fovcheck),this.config.smoothaim.enabled&&this.config.smoothaim.fovcheck.enabled&&this.config.smoothaim.fovcheck.draw&&this.drawFOV(this.config.smoothaim.fovcheck)}enemyClassTimer=null;getEnemyClassInfo(e,t){let i=Number(t?.c??t?.classIndex??t?.classId??t?.classID);if(!Number.isInteger(i)||i<0)return null;let s=(e?.classConfig||e?.classes||window.__ui?.classConfig||[])[i],o=t.loadout?.[0]??s?.loadout?.[0],l=e?.weaponConfig?.[o]||t.weapon;return{classIndex:i,className:s?.name||q[i]||`Class ${i}`,weaponIcon:typeof l?.icon=="string"?l.icon:G[i]||""}}getEnemyClassSyncedEnemies(e){return Object.values(I).filter(t=>t&&t.a&&Number(t.t)===e&&this.getEnemyClassInfo(null,t))}getEnemyClassAssetUrl(e,t,i){let n=`/textures/${t}/`,s=e.querySelector(`img[src*="${n}"]`);try{let o=new URL(s?.src||n+i,location.href),l=o.pathname.indexOf(n);return o.pathname=(l>=0?o.pathname.slice(0,l):"")+n+i,o.href}catch{return n+i}}rememberEnemyClassValue(e,t,i){t in e.dataset||(e.dataset[t]=i||"__empty__")}restoreEnemyClassRow(e){let t=e.querySelector(".compPLstCl[data-krunkceptiv-original-text]");t&&(t.textContent=t.dataset.krunkceptivOriginalText==="__empty__"?"":t.dataset.krunkceptivOriginalText||"",delete t.dataset.krunkceptivOriginalText);let i=e.querySelector(".compPLstIcn[data-krunkceptiv-original-src]");i&&(i.src=i.dataset.krunkceptivOriginalSrc==="__empty__"?"":i.dataset.krunkceptivOriginalSrc||"",delete i.dataset.krunkceptivOriginalSrc),e.querySelectorAll(".compPlWpIcn[data-krunkceptiv-generated]").forEach(n=>n.remove()),e.removeAttribute(C)}revealEnemyClassRow(e,t,i,n){let s=this.getEnemyClassInfo(n,i);if(!s)return!1;let o=t.querySelector(".compPLstCl");o&&(this.rememberEnemyClassValue(o,"krunkceptivOriginalText",o.textContent||""),o.textContent=s.className);let l=t.querySelector(".compPLstIcn");l&&(this.rememberEnemyClassValue(l,"krunkceptivOriginalSrc",l.getAttribute("src")||""),l.src=this.getEnemyClassAssetUrl(e,"classes",`icon_${s.classIndex}.png`));let u=t.querySelector(".compPlWepsL, .compPlWepsR");if(u&&s.weaponIcon){let p=u.querySelector(".compPlWpIcn");p||(p=document.createElement("img"),p.className="compPlWpIcn",p.dataset.krunkceptivGenerated="1",u.appendChild(p));let v=s.weaponIcon.endsWith(".png")?s.weaponIcon:`${s.weaponIcon}.png`;p.src=this.getEnemyClassAssetUrl(e,"weapons",v)}return t.setAttribute(C,String(i.id??i.sid??s.classIndex)),!0}getEnemyClassLocalTeam(e,t,i){let n=i.find(o=>o?.isYou),s=Number(n?.team);return s===1||s===2?s:e.querySelector(".compSwpTmB")?.textContent?.includes("Leave Team")?1:t.querySelector(".compSwpTmB")?.textContent?.includes("Leave Team")?2:0}updateEnemyClasses(){if(!this.config.enemyClasses){document.querySelectorAll(`[${C}]`).forEach(v=>this.restoreEnemyClassRow(v));return}let e=document.getElementById("compPlListL"),t=document.getElementById("compPlListR");if(!e||!t||!e.querySelector(".compPlLitL")&&!t.querySelector(".compPlLitR")){document.querySelectorAll(`[${C}]`).forEach(v=>this.restoreEnemyClassRow(v));return}let i=window.__ui?.Game||this.game,n=i?.players?.list||[],s=this.getEnemyClassLocalTeam(e,t,n);if(!s)return;let o=s===1?2:1,l=this.getEnemyClassSyncedEnemies(o),u=l.length?l:n.filter(v=>v&&!v.isYou&&Number(v.team)===o&&this.getEnemyClassInfo(i,v));Array.from((o===1?e:t).querySelectorAll(o===1?".compPlLitL":".compPlLitR")).forEach((v,b)=>{let g=u[b];g?this.revealEnemyClassRow(document,v,g,i):v.hasAttribute(C)&&this.restoreEnemyClassRow(v)})}initEnemyClassReveal(){this.enemyClassTimer===null&&(this.enemyClassTimer=window.setInterval(()=>{try{this.updateEnemyClasses()}catch{}},100))}inputTick(){this.aimbotTarget&&this.aimbot(this.aimbotTarget)}},j=O});var ee={};function Z(){if(V)return;V=!0,String.prototype.replaceAll||(String.prototype.replaceAll=function(n,s){return Object.prototype.toString.call(n).toLowerCase()==="[object regexp]"?this.replace(n,s):this.replace(new RegExp(n,"g"),s)}),window.renderers=[];let h=window.TextDecoder.prototype.decode,e=window.TextDecoder,t=0;Object.defineProperty(window,"TextDecoder",{configurable:!0,get(){return t++,t>10?e:class extends e{decode(n,s){let o=h.apply(this,arguments);return typeof o=="string"&&o.length>6e5&&(o=o.replaceAll(/([ïíìiî]+)\[['`"](HELPER|addDeathMarker|shoSpdLines)['`"]\]/gi,"((window.renderers.includes($1) ? null : window.renderers.push($1)), $1).$2")),o}}}});let i=window.setInterval(()=>{window.renderers.length&&(new j(window.renderers[0]),window.clearInterval(i))},0)}var V,D=S(()=>{N();V=!1;window.location.protocol.startsWith("http")&&Promise.resolve().then(()=>Z())});var te={};var $=S(()=>{});window.location.protocol.startsWith("http")?Promise.resolve().then(()=>(D(),ee)):Promise.resolve().then(()=>($(),te));})();
