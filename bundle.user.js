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
(()=>{var L=(c,e)=>()=>(c&&(e=c(c=0)),e);var q,Y=L(()=>{q=`<div id="Krunkceptiv">\r
    <div class="Krunkceptiv-nav">\r
        <img alt="Logo" class="Krunkceptiv-logo" src="https://www.google.com/s2/favicons?sz=128&domain=krunker.io">\r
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
                    Welcome!\r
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
</style>`});var N,G=L(()=>{N={menuBind:"ShiftRight"}});function A(){let c=new Uint8Array(12);if(typeof crypto<"u"&&crypto.getRandomValues)crypto.getRandomValues(c);else for(let e=0;e<c.length;e++)c[e]=Math.floor(Math.random()*256);return"_"+Array.from(c,e=>e.toString(36).padStart(2,"0")).join("")}var j=L(()=>{});function de(c){try{return JSON.parse(c)}catch{}try{return JSON.parse(atob(c))}catch{}return null}function me(c){return c&&typeof c=="object"&&c.esp&&typeof c.esp=="object"&&c.silentaim&&typeof c.silentaim=="object"&&c.smoothaim&&typeof c.smoothaim=="object"&&c.tracers&&typeof c.tracers=="object"}function he(){let c=[];try{for(let e=0;e<localStorage.length;e++){let t=localStorage.key(e);if(!t)continue;let s=localStorage.getItem(t);if(!s)continue;let n=de(s);me(n)&&c.push({key:t,config:n})}}catch{}return c}function fe(c){let e=c instanceof Uint8Array?c:new Uint8Array(c),t=new DataView(e.buffer,e.byteOffset,e.byteLength),s=new TextDecoder,n=0,i=m=>{if(n+m>e.length)throw new RangeError("Incomplete MessagePack value")},o=m=>{i(m);let r=e.subarray(n,n+m);return n+=m,r},d=m=>s.decode(o(m)),p=m=>{let r=new Array(m);for(let E=0;E<m;E++)r[E]=K();return r},f=m=>{let r={};for(let E=0;E<m;E++)r[String(K())]=K();return r},g=()=>{i(8);let m=t.getUint32(n),r=t.getUint32(n+4);return n+=8,m*4294967296+r},x=()=>{i(8);let m=t.getInt32(n),r=t.getUint32(n+4);return n+=8,m*4294967296+r},y=m=>(i(m+1),{type:t.getInt8(n++),data:o(m)});function K(){i(1);let m=e[n++];if(m<=127)return m;if(m>=224)return m-256;if((m&224)===160)return d(m&31);if((m&240)===144)return p(m&15);if((m&240)===128)return f(m&15);switch(m){case 192:return null;case 194:return!1;case 195:return!0;case 196:return i(1),o(e[n++]);case 197:i(2);{let r=t.getUint16(n);return n+=2,o(r)}case 198:i(4);{let r=t.getUint32(n);return n+=4,o(r)}case 199:return i(1),y(e[n++]);case 200:i(2);{let r=t.getUint16(n);return n+=2,y(r)}case 201:i(4);{let r=t.getUint32(n);return n+=4,y(r)}case 202:i(4);{let r=t.getFloat32(n);return n+=4,r}case 203:i(8);{let r=t.getFloat64(n);return n+=8,r}case 204:return i(1),e[n++];case 205:i(2);{let r=t.getUint16(n);return n+=2,r}case 206:i(4);{let r=t.getUint32(n);return n+=4,r}case 207:return g();case 208:return i(1),t.getInt8(n++);case 209:i(2);{let r=t.getInt16(n);return n+=2,r}case 210:i(4);{let r=t.getInt32(n);return n+=4,r}case 211:return x();case 212:return y(1);case 213:return y(2);case 214:return y(4);case 215:return y(8);case 216:return y(16);case 217:return i(1),d(e[n++]);case 218:i(2);{let r=t.getUint16(n);return n+=2,d(r)}case 219:i(4);{let r=t.getUint32(n);return n+=4,d(r)}case 220:i(2);{let r=t.getUint16(n);return n+=2,p(r)}case 221:i(4);{let r=t.getUint32(n);return n+=4,p(r)}case 222:i(2);{let r=t.getUint16(n);return n+=2,f(r)}case 223:i(4);{let r=t.getUint32(n);return n+=4,f(r)}default:throw new TypeError(`Unsupported MessagePack prefix: ${m}`)}}return K()}function ge(c){if(Array.isArray(c)){if(c[0]==="cd"&&c[1]&&typeof c[1]=="object"){for(let e of Object.keys(C))delete C[e];Object.assign(C,c[1])}else if(c[0]==="cda"){let e=c[1];if(e==null)return;c[2]?C[e]=c[2]:delete C[e]}}}function ve(c){let e=t=>{if(!(t instanceof ArrayBuffer)||t.byteLength===0)return;let s=t.byteLength>2?[t.byteLength-2,t.byteLength]:[t.byteLength];for(let n of s)try{let i=fe(new Uint8Array(t,0,n));ge(i);return}catch{}};c?.data instanceof ArrayBuffer?e(c.data):typeof Blob<"u"&&c?.data instanceof Blob&&c.data.arrayBuffer().then(e).catch(()=>{})}var h,J,I,M,ce,ae,re,B,O,le,R,$,ue,pe,C,X,z,Q,Z=L(()=>{Y();G();j();h=A(),J=A(),I=h.slice(1),M=`data-${I}-class-revealed`,ce=`data-${I}-original-text`,ae=`data-${I}-original-src`,re=`data-${I}-generated`,B=`${I}OriginalText`,O=`${I}OriginalSrc`,le=`${I}Generated`;R=he(),$=R.length?R[R.length-1].config:null;if($)try{localStorage.setItem(J,btoa(JSON.stringify($)))}catch{}for(let c of R)try{localStorage.removeItem(c.key)}catch{}try{localStorage.removeItem("Krunkceptiv"),localStorage.removeItem("kontraceptiv")}catch{}ue=["Triggerman","Hunter","Run N Gun","Spray N Pray","Vince","Detective","Marksman","Rocketeer","Agent","Runner","Deagler","Bowman","Commando","Trooper","Survivor","Infiltrator"],pe=["icon_2","icon_1","icon_4","icon_7","icon_6","icon_5","icon_8","icon_9","icon_10","icon_0","icon_11","icon_14","icon_15","icon_19","icon_20","icon_29"],C={};X=!1;(function(){if(X||!window.WebSocket)return;X=!0;let e=window.WebSocket,t=function(s,n){let i=n!==void 0?new e(s,n):new e(s);return i.addEventListener("message",ve),i};t.prototype=e.prototype,t.CONNECTING=e.CONNECTING,t.OPEN=e.OPEN,t.CLOSING=e.CLOSING,t.CLOSED=e.CLOSED,window.WebSocket=t})();z=class{overlay;game;controls;renderer;THREE;config;aimbotTarget;me;canBeSeenKey;ctx;canBeSeen=Symbol("canBeSeen");inputsHooked=Symbol("inputsHooked");adsFovHooked=Symbol("adsFovHooked");gameRenderHooked=Symbol("gameRenderHooked");tracerLine=Symbol("tracerLine");lastObjectLength;lastWallbangs;inputs;constructor(e){let t=$||{};this.config=this.deepMerge({esp:{enabled:!1,boxes:!1,nametags:!1,color:"#ffffff"},wallbangs:!1,noAdsFov:!1,enemyClasses:!1,silentaim:{enabled:!1,fovcheck:{enabled:!1,draw:!1,type:0,size:.5,color:"#ffffff",thickness:2}},smoothaim:{enabled:!1,x:.5,y:.5,fovcheck:{enabled:!1,draw:!1,type:0,size:.5,color:"#ffffff",thickness:2}},tracers:{enabled:!1,color:"#ffffff",visibleOnly:!1},tabPositions:{},openTabs:[],openSections:[]},t),this.saveConfig(),this.overlay=e,this.ctx=this.overlay.canvas.getContext("2d"),e.render=new Proxy(e.render,{apply:(a,l,u)=>{if(this.game=u[1],this.controls=u[2],this.renderer=u[3],this.THREE=u[3].THREE,this.me=u[4],u[3][this.adsFovHooked]||(u[3][this.adsFovHooked]=!0,u[3].adsFov=new Proxy(u[3].adsFov,{get:(v,b)=>{let w=parseInt(b.toString());return isNaN(w)?v[b]:w>=0&&w<v.length&&this.config.noAdsFov?0:v[b]}})),u[3][this.gameRenderHooked]||(u[3][this.gameRenderHooked]=!0,u[3].renderer.render=new Proxy(u[3].renderer.render,{apply:(v,b,w)=>{let S=v.apply(b,w);return this.gameFrame(),S}})),!this.canBeSeenKey&&this.me){let v=Object.keys(this.me);this.canBeSeenKey=v[v.indexOf("propID")+1]}if(this.me&&!this.me[this.inputsHooked]){this.me[this.inputsHooked]=!0;let v=Object.keys(this.me),b=v[v.indexOf("resetMeleeAnim")+1];this.me[b]=new Proxy(this.me[b],{apply:(w,S,T)=>(this.inputs=T[0],this.inputTick(),w.apply(S,T))})}let k=a.apply(l,u);return this.overlayFrame(),k}});let s={get:(a,l)=>{l||(l=this.config);let u=a.split(".");return u.length==1?l[a]:s.get(u.slice(1).join("."),l[u[0]])},set:(a,l,u)=>{u||(u=this.config);let k=a.split(".");if(k.length==1)u[a]=l,this.saveConfig();else return s.set(k.slice(1).join("."),l,u[k[0]])},toggle:(a,l)=>{l||(l=this.config);let u=a.split(".");if(u.length==1)l[a]=!l[a],this.saveConfig();else return s.toggle(u.slice(1).join("."),l[u[0]])},dragTab:a=>{if(a.target.classList.contains("minimize"))return;let l=a.target.parentElement;l&&l?.classList.contains("header")&&(l=l?.parentElement);let u=l?.parentElement,k=l?.getBoundingClientRect();if(!l||!k||!u)return;let v={x:a.clientX-k.left-k.width/2,y:a.clientY-k.top},b=S=>{if(!l||!u)return;let T=S.clientX-v.x,U=S.clientY-v.y;this.config.tabPositions[Array.from(u.children).findIndex(ie=>ie.isSameNode(l))]=[T,U],this.saveConfig(),l.style.left=T+"px",l.style.top=U+"px"},w=S=>{document.removeEventListener("mousemove",b),document.removeEventListener("mouseup",w)};document.addEventListener("mousemove",b),document.addEventListener("mouseup",w)},toggleSection:a=>{a.parentElement?.classList.toggle("open");let l=a.id.startsWith(h)?a.id.slice(h.length):a.id;this.config.openSections.includes(l)?this.config.openSections.splice(this.config.openSections.indexOf(l),1):this.config.openSections.push(l),this.saveConfig()},toggleTab:a=>{let l=a.target.parentElement;if(!l)return;let u=l.parentElement;if(!u)return;let k=Array.from(u.children).findIndex(b=>b.isSameNode(l)),v=document.getElementById(h+"-module-container");v&&(this.config.openTabs.includes(k)?(this.config.openTabs.splice(this.config.openTabs.indexOf(k),1),this.saveConfig(),v.children[k].classList.add("hidden"),l.classList.remove("open")):(this.config.openTabs.push(k),this.saveConfig(),v.children[k].classList.remove("hidden"),l.classList.add("open")))}};window[h]=s;let n=document.createElement("div");n.innerHTML=q.replaceAll("Krunkceptiv",h),document.body.insertAdjacentElement("afterbegin",n);let i=document.getElementById(h+"");i&&(i.style.transition=".5s",i.style.opacity="1",i.style.pointerEvents="all"),document.addEventListener("keydown",a=>{a.repeat||(a.key===N.menuBind||a.code===N.menuBind)&&i&&(i.style.opacity==="0"?(i.style.opacity="1",i.style.pointerEvents="all"):(i.style.opacity="0",i.style.pointerEvents="none"))});let o=document.getElementById(h+"-module-container");if(o)for(let a=0;a<o.children.length;a++){let l=o.children[a];this.config.tabPositions[a]&&(l.style.left=this.config.tabPositions[a][0]+"px",l.style.top=this.config.tabPositions[a][1]+"px"),this.config.openTabs.includes(a)&&l.classList.remove("hidden")}let d=document.getElementById(h+"-nav");if(d)for(let a=0;a<d.children.length;a++){let l=d.children[a];this.config.openTabs.includes(a)&&l.classList.add("open")}for(let a=0;a<this.config.openSections.length;a++){let l=this.config.openSections[a];document.getElementById(h+l)?.parentElement?.classList.add("open")}if(this.config.esp.enabled&&document.getElementById(h+".esp.enabled")?.classList.add("on"),this.config.esp.boxes){let a=document.getElementById(h+".esp.boxes");a&&(a.checked=!0)}if(this.config.esp.nametags){let a=document.getElementById(h+".esp.nametags");a&&(a.checked=!0)}let p=document.getElementById(h+".esp.color");p&&(p.value=this.config.esp.color),this.config.noAdsFov&&document.getElementById(h+".noAdsFov")?.classList.add("on"),this.config.tracers.enabled&&document.getElementById(h+".tracers.enabled")?.classList.add("on");let f=document.getElementById(h+".tracers.color");f&&(f.value=this.config.tracers.color);let g=document.getElementById(h+".tracers.visibleOnly");g&&this.config.tracers.visibleOnly&&(g.checked=!0),this.config.silentaim.enabled&&document.getElementById(h+".silentaim.enabled")?.classList.add("on");let x=document.getElementById(h+".silentaim.fovcheck.enabled");x&&this.config.silentaim.fovcheck.enabled&&(x.checked=!0),document.getElementById(h+".silentaim.fovcheck.type")?.children[this.config.silentaim.fovcheck.type]?.dispatchEvent(new Event("click",{bubbles:!0}));let y=document.getElementById(h+".silentaim.fovcheck.draw");y&&this.config.silentaim.fovcheck.draw&&(y.checked=!0);let K=document.getElementById(h+".silentaim.fovcheck.color");K&&(K.value=this.config.silentaim.fovcheck.color);let m=document.getElementById(h+".silentaim.fovcheck.size");m&&(m.value=this.config.silentaim.fovcheck.size.toString(),m.dispatchEvent(new Event("input")));let r=document.getElementById(h+".silentaim.fovcheck.thickness");r&&(r.value=this.config.silentaim.fovcheck.thickness.toString(),r.dispatchEvent(new Event("input"))),this.config.smoothaim.enabled&&document.getElementById(h+".smoothaim.enabled")?.classList.add("on");let E=document.getElementById(h+".smoothaim.x");E&&(E.value=this.config.smoothaim.x.toString(),E.dispatchEvent(new Event("input")));let H=document.getElementById(h+".smoothaim.y");H&&(H.value=this.config.smoothaim.y.toString(),H.dispatchEvent(new Event("input")));let D=document.getElementById(h+".smoothaim.fovcheck.enabled");D&&this.config.smoothaim.fovcheck.enabled&&(D.checked=!0),document.getElementById(h+".smoothaim.fovcheck.type")?.children[this.config.smoothaim.fovcheck.type]?.dispatchEvent(new Event("click",{bubbles:!0}));let V=document.getElementById(h+".smoothaim.fovcheck.draw");V&&this.config.smoothaim.fovcheck.draw&&(V.checked=!0);let W=document.getElementById(h+".smoothaim.fovcheck.color");W&&(W.value=this.config.smoothaim.fovcheck.color);let P=document.getElementById(h+".smoothaim.fovcheck.size");P&&(P.value=this.config.smoothaim.fovcheck.size.toString(),P.dispatchEvent(new Event("input")));let F=document.getElementById(h+".smoothaim.fovcheck.thickness");F&&(F.value=this.config.smoothaim.fovcheck.thickness.toString(),F.dispatchEvent(new Event("input"))),this.config.wallbangs&&document.getElementById(h+".wallbangs")?.classList.add("on"),this.config.enemyClasses&&document.getElementById(h+".enemyClasses")?.classList.add("on"),this.initEnemyClassReveal()}saveConfig(){try{localStorage.setItem(J,btoa(JSON.stringify(this.config)))}catch{}}deepMerge(e,t){if(!e||!t)return t||e;for(let s in t)typeof t[s]=="object"&&t[s]?(e[s]||(e[s]=Array.isArray(t[s])?[]:{}),this.deepMerge(e[s],t[s])):e[s]=t[s];return e}inFrustum(e){if(!this.renderer)return!1;let t=this.renderer.frustum.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}screenPos(e,t=0){return this.renderer?(e=e.clone(),e.y+=t,e.project(this.renderer.camera),e.x=(e.x+1)*.5*this.overlay.canvas.width,e.y=-(e.y-1)*.5*this.overlay.canvas.height,e):e.clone()}normalize(e){return(e+Math.PI)%(Math.PI*2)-Math.PI}esp(e){if(!this.ctx||!this.config.esp.enabled||e.isYou||!e.active||!e.objInstances||!this.inFrustum(e.objInstances?.position)||this.me?.team&&this.me.team===e.team)return;let t=this.screenPos(e.objInstances.position),s=this.screenPos(e.objInstances.position,e.height),n=this.screenPos(e.objInstances.position,e.height-e.crouchVal*3),i=~~(t.y-n.y),o=~~(t.y-s.y)*.6;this.ctx.save(),this.config.esp.boxes&&(this.ctx.lineWidth=3,this.ctx.strokeStyle="#000000",this.ctx.strokeRect(n.x-o/2,n.y,o,i),this.ctx.lineWidth=2,this.ctx.strokeStyle=this.config.esp.color,this.ctx.strokeRect(n.x-o/2,n.y,o,i)),this.ctx.restore()}anglesTo(e,t,s){return[Math.atan2(e.x-t.x,e.z-t.z),Math.atan2(t.y-e.y,Math.hypot(e.x-t.x,e.z-t.z))-(s||0)]}aimbot(e){let t=this.me?.objInstances?.position.clone(),s=e.player.objInstances?.position.clone();if(!this.me||!t||!s||!this.controls)return;t.y+=this.me.height,s.y+=e.player.height-e.player.crouchVal*3+.5;let n=this.anglesTo(t,s,this.me.recoilAnimY*.3);if(this.me.didShoot&&(this.inputs[5]=0),this.config.silentaim.enabled&&(!this.config.silentaim.fovcheck.enabled||this.inFOV(e.player,this.config.silentaim.fovcheck.type,this.config.silentaim.fovcheck.size))&&this.inputs[5]&&!this.me.didShoot&&(this.inputs[3]=n[0]*1e3,this.inputs[2]=n[1]*1e3),this.config.smoothaim.enabled&&(!this.config.smoothaim.fovcheck.enabled||this.inFOV(e.player,this.config.smoothaim.fovcheck.type,this.config.smoothaim.fovcheck.size))){let i=this.normalize(n[0]-this.normalize(this.controls.object.rotation.y)),o=this.normalize(n[1]-this.normalize(this.controls.pchObjc.rotation.x)),d=Math.min(.1-this.config.smoothaim.x/10,Math.abs(i)),p=Math.min(.1-this.config.smoothaim.y/10,Math.abs(o));i<0&&(d*=-1),o<0&&(p*=-1),this.controls.object.rotation.y+=d,this.controls.pchObjc.rotation.x+=p}}aimbotCalc(e,t){if(!this.me?.objInstances||!e.active||!e.objInstances||!e.canBeSeen||this.me.team&&this.me.team===e.team)return t;let s=this.me?.objInstances?.position.distanceTo(e.objInstances?.position),n=t?s>t.maxDistance?s:t.maxDistance:s,i=this.me.health,o=t?i>t.maxHealth?i:t.maxHealth:i,d=0;this.config.silentaim.enabled&&(!this.config.silentaim.fovcheck.enabled||this.inFOV(e,this.config.silentaim.fovcheck.type,this.config.silentaim.fovcheck.size))&&d++,this.config.smoothaim.enabled&&(!this.config.smoothaim.fovcheck.enabled||this.inFOV(e,this.config.smoothaim.fovcheck.type,this.config.smoothaim.fovcheck.size))&&d++;let p=t?t.fovCount:0;if(d>p&&d>0)return{player:e,distance:s,fovCount:d,health:i,maxDistance:n,maxHealth:o};if(d==p&&d>0){let f=t?1-t.distance/n:-1,g=1-s/n;if(g>f)return{player:e,distance:s,maxDistance:n,health:i,maxHealth:o,fovCount:d};if(g==f){let x=t?1-t.health/o:-1;if(1-i/o>x)return{player:e,distance:s,health:i,maxDistance:n,maxHealth:o,fovCount:d}}}return t}inFOV(e,t,s){return t==0&&e.objInstances?this.inFrustum(e.objInstances.position)&&(()=>{let n=this.screenPos(e.objInstances.position),i=this.screenPos(e.objInstances.position,e.height),o=this.screenPos(e.objInstances.position,e.height-e.crouchVal*3),d=~~(n.y-i.y)*.6,p={min:{x:n.x-d/2,y:o.y},max:{x:n.x+d/2,y:n.y}},f={x:this.overlay.canvas.width/2,y:this.overlay.canvas.height/2},g=Math.min(window.innerHeight,window.innerWidth)*s*.5,x=p.min.x>f.x?p.min.x:f.x>p.max.x?p.max.x:f.x,y=p.min.y>f.y?p.min.y:f.y>p.max.y?p.max.y:f.y;return g**2>=(f.x-x)**2+(f.y-y)**2})():t==1&&e.objInstances?this.inFrustum(e.objInstances.position):!1}drawFOV(e){if(this.ctx&&e.type==0){let t=Math.min(window.innerHeight,window.innerWidth)*e.size*.5;this.ctx.save(),this.ctx.strokeStyle=e.color,this.ctx.lineWidth=e.thickness,this.ctx.beginPath(),this.ctx.arc(this.overlay.canvas.width/2,this.overlay.canvas.height/2,t,0,2*Math.PI),this.ctx.stroke(),this.ctx.closePath(),this.ctx.restore()}}tracerLines=[];tracers(e,t){if(!this.renderer)return;let s=this.tracerLines.find(i=>i.playerId==e.id);if((!e.active||this.me?.team&&this.me.team===e.team)&&s&&(this.renderer.scene.remove(s.object),this.tracerLines.splice(this.tracerLines.indexOf(s),1),s=null),!this.controls||!this.THREE||!e.active||e.isYou||this.me?.team&&this.me.team===e.team||!e.objInstances)return;let n=[t,e.objInstances.position.clone()];s||(s={playerId:e.id,object:new this.THREE.Line},s.object.frustumCulled=!1,s.object.depthTest=!1,this.renderer.scene.add(s.object),this.tracerLines.push(s)),s.object.visible=this.config.tracers.visibleOnly?e.canBeSeen:!0,s.object.geometry.setFromPoints(n),s.object.material.color.set(this.config.tracers.color),s.object.material.needsUpdate=!0}gameFrame(){if(!this.game||!this.renderer||!this.controls||!this.THREE)return;let e=this.game?.players.list,t=[...this.tracerLines],s=this.controls.object.position.clone(),n=new this.THREE.Vector3(0,0,0);if(this.renderer.camera.getWorldDirection(n),s.add(n),this.config.tracers.enabled)for(let i=0;i<e.length;i++)this.tracers(e[i],s),t.splice(t.findIndex(o=>o.playerId==e[i].id),1);for(let i=0;i<t.length;i++)this.tracerLines.splice(this.tracerLines.indexOf(t[i]),1),this.renderer?.scene.remove(t[i].object)}overlayFrame(){if(!this.game)return;this.me||(this.lastWallbangs=!this.lastWallbangs);let e=this.game.players.list,t=null,s=this.game.map.manager.objects;if(this.lastObjectLength!=s.length||this.lastWallbangs!==this.config.wallbangs)for(let n=0;n<s.length;n++)s[n].penetrable&&(s[n].transparent=this.config.wallbangs);this.lastObjectLength=s.length,this.lastWallbangs=this.config.wallbangs;for(let n=0;n<e.length;n++){let i=e[n];try{Object.defineProperty(i,"canBeSeen",{get:()=>i[this.canBeSeen],set:o=>i[this.canBeSeen]=o}),this.canBeSeenKey&&Object.defineProperty(i,this.canBeSeenKey,{get:()=>this.config.esp.enabled&&this.config.esp.nametags?!0:i[this.canBeSeen],set:o=>i[this.canBeSeen]=o})}catch{}this.esp(i),t=this.aimbotCalc(i,t)}this.aimbotTarget=t,this.config.silentaim.enabled&&this.config.silentaim.fovcheck.enabled&&this.config.silentaim.fovcheck.draw&&this.drawFOV(this.config.silentaim.fovcheck),this.config.smoothaim.enabled&&this.config.smoothaim.fovcheck.enabled&&this.config.smoothaim.fovcheck.draw&&this.drawFOV(this.config.smoothaim.fovcheck)}enemyClassTimer=null;getEnemyClassInfo(e,t){let s=Number(t?.c??t?.classIndex??t?.classId??t?.classID);if(!Number.isInteger(s)||s<0)return null;let i=(e?.classConfig||e?.classes||window.__ui?.classConfig||[])[s],o=t.loadout?.[0]??i?.loadout?.[0],d=e?.weaponConfig?.[o]||t.weapon;return{classIndex:s,className:i?.name||ue[s]||`Class ${s}`,weaponIcon:typeof d?.icon=="string"?d.icon:pe[s]||""}}getEnemyClassSyncedEnemies(e){return Object.values(C).filter(t=>t&&t.a&&Number(t.t)===e&&this.getEnemyClassInfo(null,t))}getEnemyClassAssetUrl(e,t,s){let n=`/textures/${t}/`,i=e.querySelector(`img[src*="${n}"]`);try{let o=new URL(i?.src||n+s,location.href),d=o.pathname.indexOf(n);return o.pathname=(d>=0?o.pathname.slice(0,d):"")+n+s,o.href}catch{return n+s}}rememberEnemyClassValue(e,t,s){t in e.dataset||(e.dataset[t]=s||"__empty__")}restoreEnemyClassRow(e){let t=e.querySelector(`.compPLstCl[${ce}]`);t&&(t.textContent=t.dataset[B]==="__empty__"?"":t.dataset[B]||"",delete t.dataset[B]);let s=e.querySelector(`.compPLstIcn[${ae}]`);s&&(s.src=s.dataset[O]==="__empty__"?"":s.dataset[O]||"",delete s.dataset[O]),e.querySelectorAll(`.compPlWpIcn[${re}]`).forEach(n=>n.remove()),e.removeAttribute(M)}revealEnemyClassRow(e,t,s,n){let i=this.getEnemyClassInfo(n,s);if(!i)return!1;let o=t.querySelector(".compPLstCl");o&&(this.rememberEnemyClassValue(o,B,o.textContent||""),o.textContent=i.className);let d=t.querySelector(".compPLstIcn");d&&(this.rememberEnemyClassValue(d,O,d.getAttribute("src")||""),d.src=this.getEnemyClassAssetUrl(e,"classes",`icon_${i.classIndex}.png`));let p=t.querySelector(".compPlWepsL, .compPlWepsR");if(p&&i.weaponIcon){let f=p.querySelector(".compPlWpIcn");f||(f=document.createElement("img"),f.className="compPlWpIcn",f.dataset[le]="1",p.appendChild(f));let g=i.weaponIcon.endsWith(".png")?i.weaponIcon:`${i.weaponIcon}.png`;f.src=this.getEnemyClassAssetUrl(e,"weapons",g)}return t.setAttribute(M,String(s.id??s.sid??i.classIndex)),!0}getEnemyClassLocalTeam(e,t,s){let n=s.find(o=>o?.isYou),i=Number(n?.team);return i===1||i===2?i:e.querySelector(".compSwpTmB")?.textContent?.includes("Leave Team")?1:t.querySelector(".compSwpTmB")?.textContent?.includes("Leave Team")?2:0}updateEnemyClasses(){if(!this.config.enemyClasses){document.querySelectorAll(`[${M}]`).forEach(g=>this.restoreEnemyClassRow(g));return}let e=document.getElementById("compPlListL"),t=document.getElementById("compPlListR");if(!e||!t||!e.querySelector(".compPlLitL")&&!t.querySelector(".compPlLitR")){document.querySelectorAll(`[${M}]`).forEach(g=>this.restoreEnemyClassRow(g));return}let s=window.__ui?.Game||this.game,n=s?.players?.list||[],i=this.getEnemyClassLocalTeam(e,t,n);if(!i)return;let o=i===1?2:1,d=this.getEnemyClassSyncedEnemies(o),p=d.length?d:n.filter(g=>g&&!g.isYou&&Number(g.team)===o&&this.getEnemyClassInfo(s,g));Array.from((o===1?e:t).querySelectorAll(o===1?".compPlLitL":".compPlLitR")).forEach((g,x)=>{let y=p[x];y?this.revealEnemyClassRow(document,g,y,s):g.hasAttribute(M)&&this.restoreEnemyClassRow(g)})}initEnemyClassReveal(){this.enemyClassTimer===null&&(this.enemyClassTimer=window.setInterval(()=>{try{this.updateEnemyClasses()}catch{}},100))}inputTick(){this.aimbotTarget&&this.aimbot(this.aimbotTarget)}},Q=z});var ke={};function ye(){if(ee)return;ee=!0,String.prototype.replaceAll||(String.prototype.replaceAll=function(n,i){return Object.prototype.toString.call(n).toLowerCase()==="[object regexp]"?this.replace(n,i):this.replace(new RegExp(n,"g"),i)}),window[_]=[];let c=window.TextDecoder.prototype.decode,e=window.TextDecoder,t=0;Object.defineProperty(window,"TextDecoder",{configurable:!0,get(){return t++,t>10?e:class extends e{decode(n,i){let o=c.apply(this,arguments);return typeof o=="string"&&o.length>6e5&&(o=o.replaceAll(/([ïíìiî]+)\[['`"](HELPER|addDeathMarker|shoSpdLines)['`"]\]/gi,`((window.${_}.includes($1) ? null : window.${_}.push($1)), $1).$2`)),o}}}});let s=window.setInterval(()=>{let n=window[_];n&&n.length&&(new Q(n[0]),window.clearInterval(s))},0)}var ee,_,te=L(()=>{Z();j();ee=!1,_=A();window.location.protocol.startsWith("http")&&Promise.resolve().then(()=>ye())});var be={};var ne=L(()=>{});window.location.protocol.startsWith("http")?Promise.resolve().then(()=>(te(),ke)):Promise.resolve().then(()=>(ne(),be));})();
