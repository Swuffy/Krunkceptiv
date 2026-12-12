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
(()=>{var K=(k,e)=>()=>(k&&(e=k(k=0)),e);var z,C=K(()=>{z=`<div id="Krunkceptiv">\r
    <div class="Krunkceptiv-nav">\r
        <img alt="Krunkceptiv Logo" class="Krunkceptiv-logo" src="...">\r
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
</style>`});var P,j=K(()=>{P={menuBind:"Insert"}});var F,V,A=K(()=>{C();j();F=class{overlay;game;controls;renderer;THREE;config;aimbotTarget;me;canBeSeenKey;ctx;canBeSeen=Symbol("canBeSeen");inputsHooked=Symbol("inputsHooked");adsFovHooked=Symbol("adsFovHooked");gameRenderHooked=Symbol("gameRenderHooked");tracerLine=Symbol("tracerLine");lastObjectLength;lastWallbangs;inputs;constructor(e){let t={};try{t=JSON.parse(localStorage.Krunkceptiv)}catch{}this.config=this.deepMerge({esp:{enabled:!1,boxes:!1,nametags:!1,color:"#ffffff"},wallbangs:!1,silentaim:{enabled:!1,fovcheck:{enabled:!1,draw:!1,type:0,size:.5,color:"#ffffff",thickness:2}},smoothaim:{enabled:!1,x:.5,y:.5,fovcheck:{enabled:!1,draw:!1,type:0,size:.5,color:"#ffffff",thickness:2}},tracers:{enabled:!1,color:"#ffffff",visibleOnly:!1},tabPositions:{},openTabs:[],openSections:[]},t),this.overlay=e,this.ctx=this.overlay.canvas.getContext("2d"),e.render=new Proxy(e.render,{apply:(s,c,a)=>{if(this.game=a[1],this.controls=a[2],this.renderer=a[3],this.THREE=a[3].THREE,this.me=a[4],a[3][this.adsFovHooked]||(a[3][this.adsFovHooked]=!0,a[3].adsFov=new Proxy(a[3].adsFov,{get:(r,u)=>{let v=parseInt(u.toString());return isNaN(v)?r[u]:v>=0&&v<r.length&&this.config.noAdsFov?0:r[u]}})),a[3][this.gameRenderHooked]||(a[3][this.gameRenderHooked]=!0,a[3].renderer.render=new Proxy(a[3].renderer.render,{apply:(r,u,v)=>{let g=r.apply(u,v);return this.gameFrame(),g}})),!this.canBeSeenKey&&this.me){let r=Object.keys(this.me);this.canBeSeenKey=r[r.indexOf("propID")+1]}if(this.me&&!this.me[this.inputsHooked]){this.me[this.inputsHooked]=!0;let r=Object.keys(this.me),u=r[r.indexOf("resetMeleeAnim")+1];this.me[u]=new Proxy(this.me[u],{apply:(v,g,x)=>(this.inputs=x[0],this.inputTick(),v.apply(g,x))})}let m=s.apply(c,a);return this.overlayFrame(),m}}),window.Krunkceptiv={get:(s,c)=>{c||(c=this.config);let a=s.split(".");return a.length==1?c[s]:window.Krunkceptiv.get(a.slice(1).join("."),c[a[0]])},set:(s,c,a)=>{a||(a=this.config);let m=s.split(".");if(m.length==1)a[s]=c,this.saveConfig();else return window.Krunkceptiv.set(m.slice(1).join("."),c,a[m[0]])},toggle:(s,c)=>{c||(c=this.config);let a=s.split(".");if(a.length==1)c[s]=!c[s],this.saveConfig();else return window.Krunkceptiv.toggle(a.slice(1).join("."),c[a[0]])},dragTab:s=>{if(s.target.classList.contains("minimize"))return;let c=s.target.parentElement;c&&c?.classList.contains("header")&&(c=c?.parentElement);let a=c?.parentElement,m=c?.getBoundingClientRect();if(!c||!m||!a)return;let r={x:s.clientX-m.left-m.width/2,y:s.clientY-m.top},u=g=>{if(!c||!a)return;let x=g.clientX-r.x,O=g.clientY-r.y;this.config.tabPositions[Array.from(a.children).findIndex(W=>W.isSameNode(c))]=[x,O],this.saveConfig(),c.style.left=x+"px",c.style.top=O+"px"},v=g=>{document.removeEventListener("mousemove",u),document.removeEventListener("mouseup",v)};document.addEventListener("mousemove",u),document.addEventListener("mouseup",v)},toggleSection:s=>{s.parentElement?.classList.toggle("open"),this.config.openSections.includes(s.id)?this.config.openSections.splice(this.config.openSections.indexOf(s.id),1):this.config.openSections.push(s.id),this.saveConfig()},toggleTab:s=>{let c=s.target.parentElement;if(!c)return;let a=c.parentElement;if(!a)return;let m=Array.from(a.children).findIndex(u=>u.isSameNode(c)),r=document.getElementById("Krunkceptiv-module-container");r&&(this.config.openTabs.includes(m)?(this.config.openTabs.splice(this.config.openTabs.indexOf(m),1),this.saveConfig(),r.children[m].classList.add("hidden"),c.classList.remove("open")):(this.config.openTabs.push(m),this.saveConfig(),r.children[m].classList.remove("hidden"),c.classList.add("open")))}};let i=document.createElement("div");i.innerHTML=z,document.body.insertAdjacentElement("afterbegin",i);let n=document.getElementById("Krunkceptiv");n&&(n.style.transition=".5s",n.style.opacity="0",n.style.pointerEvents="none"),document.addEventListener("keydown",s=>{s.key===P.menuBind&&n&&(n.style.opacity==="0"?(n.style.opacity="1",n.style.pointerEvents="all"):(n.style.opacity="0",n.style.pointerEvents="none"))});let o=document.getElementById("Krunkceptiv-module-container");if(o)for(let s=0;s<o.children.length;s++){let c=o.children[s];this.config.tabPositions[s]&&(c.style.left=this.config.tabPositions[s][0]+"px",c.style.top=this.config.tabPositions[s][1]+"px"),this.config.openTabs.includes(s)&&c.classList.remove("hidden")}let l=document.getElementById("Krunkceptiv-nav");if(l)for(let s=0;s<l.children.length;s++){let c=l.children[s];this.config.openTabs.includes(s)&&c.classList.add("open")}for(let s=0;s<this.config.openSections.length;s++){let c=this.config.openSections[s];document.getElementById(c)?.parentElement?.classList.add("open")}if(this.config.esp.enabled&&document.getElementById("Krunkceptiv.esp.enabled")?.classList.add("on"),this.config.esp.boxes){let s=document.getElementById("Krunkceptiv.esp.boxes");s&&(s.checked=!0)}if(this.config.esp.nametags){let s=document.getElementById("Krunkceptiv.esp.nametags");s&&(s.checked=!0)}let d=document.getElementById("Krunkceptiv.esp.color");d&&(d.value=this.config.esp.color),this.config.noAdsFov&&document.getElementById("Krunkceptiv.noAdsFov")?.classList.add("on"),this.config.tracers.enabled&&document.getElementById("Krunkceptiv.tracers.enabled")?.classList.add("on");let h=document.getElementById("Krunkceptiv.tracers.color");h&&(h.value=this.config.tracers.color);let p=document.getElementById("Krunkceptiv.tracers.visibleOnly");p&&this.config.tracers.visibleOnly&&(p.checked=!0),this.config.silentaim.enabled&&document.getElementById("Krunkceptiv.silentaim.enabled")?.classList.add("on");let f=document.getElementById("Krunkceptiv.silentaim.fovcheck.enabled");f&&this.config.silentaim.fovcheck.enabled&&(f.checked=!0),document.getElementById("Krunkceptiv.silentaim.fovcheck.type")?.children[this.config.silentaim.fovcheck.type]?.dispatchEvent(new Event("click",{bubbles:!0}));let b=document.getElementById("Krunkceptiv.silentaim.fovcheck.draw");b&&this.config.silentaim.fovcheck.draw&&(b.checked=!0);let y=document.getElementById("Krunkceptiv.silentaim.fovcheck.color");y&&(y.value=this.config.silentaim.fovcheck.color);let w=document.getElementById("Krunkceptiv.silentaim.fovcheck.size");w&&(w.value=this.config.silentaim.fovcheck.size.toString(),w.dispatchEvent(new Event("input")));let E=document.getElementById("Krunkceptiv.silentaim.fovcheck.thickness");E&&(E.value=this.config.silentaim.fovcheck.thickness.toString(),E.dispatchEvent(new Event("input"))),this.config.smoothaim.enabled&&document.getElementById("Krunkceptiv.smoothaim.enabled")?.classList.add("on");let I=document.getElementById("Krunkceptiv.smoothaim.x");I&&(I.value=this.config.smoothaim.x.toString(),I.dispatchEvent(new Event("input")));let L=document.getElementById("Krunkceptiv.smoothaim.y");L&&(L.value=this.config.smoothaim.y.toString(),L.dispatchEvent(new Event("input")));let B=document.getElementById("Krunkceptiv.smoothaim.fovcheck.enabled");B&&this.config.smoothaim.fovcheck.enabled&&(B.checked=!0),document.getElementById("Krunkceptiv.smoothaim.fovcheck.type")?.children[this.config.smoothaim.fovcheck.type]?.dispatchEvent(new Event("click",{bubbles:!0}));let H=document.getElementById("Krunkceptiv.smoothaim.fovcheck.draw");H&&this.config.smoothaim.fovcheck.draw&&(H.checked=!0);let M=document.getElementById("Krunkceptiv.smoothaim.fovcheck.color");M&&(M.value=this.config.smoothaim.fovcheck.color);let T=document.getElementById("Krunkceptiv.smoothaim.fovcheck.size");T&&(T.value=this.config.smoothaim.fovcheck.size.toString(),T.dispatchEvent(new Event("input")));let S=document.getElementById("Krunkceptiv.smoothaim.fovcheck.thickness");S&&(S.value=this.config.smoothaim.fovcheck.thickness.toString(),S.dispatchEvent(new Event("input"))),this.config.wallbangs&&document.getElementById("Krunkceptiv.wallbangs")?.classList.add("on")}saveConfig(){localStorage.Krunkceptiv=JSON.stringify(this.config)}deepMerge(e,t){if(!e||!t)return t||e;for(let i in t)typeof t[i]=="object"&&t[i]?(e[i]||(e[i]=Array.isArray(t[i])?[]:{}),this.deepMerge(e[i],t[i])):e[i]=t[i];return e}inFrustum(e){if(!this.renderer)return!1;let t=this.renderer.frustum.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}screenPos(e,t=0){return this.renderer?(e=e.clone(),e.y+=t,e.project(this.renderer.camera),e.x=(e.x+1)*.5*this.overlay.canvas.width,e.y=-(e.y-1)*.5*this.overlay.canvas.height,e):e.clone()}normalize(e){return(e+Math.PI)%(Math.PI*2)-Math.PI}esp(e){if(!this.ctx||!this.config.esp.enabled||e.isYou||!e.active||!e.objInstances||!this.inFrustum(e.objInstances?.position)||this.me?.team&&this.me.team===e.team)return;let t=this.screenPos(e.objInstances.position),i=this.screenPos(e.objInstances.position,e.height),n=this.screenPos(e.objInstances.position,e.height-e.crouchVal*3),o=~~(t.y-n.y),l=~~(t.y-i.y)*.6;this.ctx.save(),this.config.esp.boxes&&(this.ctx.lineWidth=3,this.ctx.strokeStyle="#000000",this.ctx.strokeRect(n.x-l/2,n.y,l,o),this.ctx.lineWidth=2,this.ctx.strokeStyle=this.config.esp.color,this.ctx.strokeRect(n.x-l/2,n.y,l,o)),this.ctx.restore()}anglesTo(e,t,i){return[Math.atan2(e.x-t.x,e.z-t.z),Math.atan2(t.y-e.y,Math.hypot(e.x-t.x,e.z-t.z))-(i||0)]}aimbot(e){let t=this.me?.objInstances?.position.clone(),i=e.player.objInstances?.position.clone();if(!this.me||!t||!i||!this.controls)return;t.y+=this.me.height,i.y+=e.player.height-e.player.crouchVal*3+.5;let n=this.anglesTo(t,i,this.me.recoilAnimY*.3);if(this.me.didShoot&&(this.inputs[5]=0),this.config.silentaim.enabled&&(!this.config.silentaim.fovcheck.enabled||this.inFOV(e.player,this.config.silentaim.fovcheck.type,this.config.silentaim.fovcheck.size))&&this.inputs[5]&&!this.me.didShoot&&(this.inputs[3]=n[0]*1e3,this.inputs[2]=n[1]*1e3),this.config.smoothaim.enabled&&(!this.config.smoothaim.fovcheck.enabled||this.inFOV(e.player,this.config.smoothaim.fovcheck.type,this.config.smoothaim.fovcheck.size))){let o=this.normalize(n[0]-this.normalize(this.controls.object.rotation.y)),l=this.normalize(n[1]-this.normalize(this.controls.pchObjc.rotation.x)),d=Math.min(.1-this.config.smoothaim.x/10,Math.abs(o)),h=Math.min(.1-this.config.smoothaim.y/10,Math.abs(l));o<0&&(d*=-1),l<0&&(h*=-1),this.controls.object.rotation.y+=d,this.controls.pchObjc.rotation.x+=h}}aimbotCalc(e,t){if(!this.me?.objInstances||!e.active||!e.objInstances||!e.canBeSeen||this.me.team&&this.me.team===e.team)return t;let i=this.me?.objInstances?.position.distanceTo(e.objInstances?.position),n=t?i>t.maxDistance?i:t.maxDistance:i,o=this.me.health,l=t?o>t.maxHealth?o:t.maxHealth:o,d=0;this.config.silentaim.enabled&&(!this.config.silentaim.fovcheck.enabled||this.inFOV(e,this.config.silentaim.fovcheck.type,this.config.silentaim.fovcheck.size))&&d++,this.config.smoothaim.enabled&&(!this.config.smoothaim.fovcheck.enabled||this.inFOV(e,this.config.smoothaim.fovcheck.type,this.config.smoothaim.fovcheck.size))&&d++;let h=t?t.fovCount:0;if(d>h&&d>0)return{player:e,distance:i,fovCount:d,health:o,maxDistance:n,maxHealth:l};if(d==h&&d>0){let p=t?1-t.distance/n:-1,f=1-i/n;if(f>p)return{player:e,distance:i,maxDistance:n,health:o,maxHealth:l,fovCount:d};if(f==p){let b=t?1-t.health/l:-1;if(1-o/l>b)return{player:e,distance:i,health:o,maxDistance:n,maxHealth:l,fovCount:d}}}return t}inFOV(e,t,i){return t==0&&e.objInstances?this.inFrustum(e.objInstances.position)&&(()=>{let n=this.screenPos(e.objInstances.position),o=this.screenPos(e.objInstances.position,e.height),l=this.screenPos(e.objInstances.position,e.height-e.crouchVal*3),d=~~(n.y-o.y)*.6,h={min:{x:n.x-d/2,y:l.y},max:{x:n.x+d/2,y:n.y}},p={x:this.overlay.canvas.width/2,y:this.overlay.canvas.height/2},f=Math.min(window.innerHeight,window.innerWidth)*i*.5,b=h.min.x>p.x?h.min.x:p.x>h.max.x?h.max.x:p.x,y=h.min.y>p.y?h.min.y:p.y>h.max.y?h.max.y:p.y;return f**2>=(p.x-b)**2+(p.y-y)**2})():t==1&&e.objInstances?this.inFrustum(e.objInstances.position):!1}drawFOV(e){if(this.ctx&&e.type==0){let t=Math.min(window.innerHeight,window.innerWidth)*e.size*.5;this.ctx.save(),this.ctx.strokeStyle=e.color,this.ctx.lineWidth=e.thickness,this.ctx.beginPath(),this.ctx.arc(this.overlay.canvas.width/2,this.overlay.canvas.height/2,t,0,2*Math.PI),this.ctx.stroke(),this.ctx.closePath(),this.ctx.restore()}}tracerLines=[];tracers(e,t){if(!this.renderer)return;let i=this.tracerLines.find(o=>o.playerId==e.id);if((!e.active||this.me?.team&&this.me.team===e.team)&&i&&(this.renderer.scene.remove(i.object),this.tracerLines.splice(this.tracerLines.indexOf(i),1),i=null),!this.controls||!this.THREE||!e.active||e.isYou||this.me?.team&&this.me.team===e.team||!e.objInstances)return;let n=[t,e.objInstances.position.clone()];i||(i={playerId:e.id,object:new this.THREE.Line},i.object.frustumCulled=!1,i.object.depthTest=!1,this.renderer.scene.add(i.object),this.tracerLines.push(i)),i.object.visible=this.config.tracers.visibleOnly?e.canBeSeen:!0,i.object.geometry.setFromPoints(n),i.object.material.color.set(this.config.tracers.color),i.object.material.needsUpdate=!0}gameFrame(){if(!this.game||!this.renderer||!this.controls||!this.THREE)return;let e=this.game?.players.list,t=[...this.tracerLines],i=this.controls.object.position.clone(),n=new this.THREE.Vector3(0,0,0);if(this.renderer.camera.getWorldDirection(n),i.add(n),this.config.tracers.enabled)for(let o=0;o<e.length;o++)this.tracers(e[o],i),t.splice(t.findIndex(l=>l.playerId==e[o].id),1);for(let o=0;o<t.length;o++)this.tracerLines.splice(this.tracerLines.indexOf(t[o]),1),this.renderer?.scene.remove(t[o].object)}overlayFrame(){if(!this.game)return;this.me||(this.lastWallbangs=!this.lastWallbangs);let e=this.game.players.list,t=null,i=this.game.map.manager.objects;if(this.lastObjectLength!=i.length||this.lastWallbangs!==this.config.wallbangs)for(let n=0;n<i.length;n++)i[n].penetrable&&(i[n].transparent=this.config.wallbangs);this.lastObjectLength=i.length,this.lastWallbangs=this.config.wallbangs;for(let n=0;n<e.length;n++){let o=e[n];try{Object.defineProperty(o,"canBeSeen",{get:()=>o[this.canBeSeen],set:l=>o[this.canBeSeen]=l}),this.canBeSeenKey&&Object.defineProperty(o,this.canBeSeenKey,{get:()=>this.config.esp.enabled&&this.config.esp.nametags?!0:o[this.canBeSeen],set:l=>o[this.canBeSeen]=l})}catch{}this.esp(o),t=this.aimbotCalc(o,t)}this.aimbotTarget=t,this.config.silentaim.enabled&&this.config.silentaim.fovcheck.enabled&&this.config.silentaim.fovcheck.draw&&this.drawFOV(this.config.silentaim.fovcheck),this.config.smoothaim.enabled&&this.config.smoothaim.fovcheck.enabled&&this.config.smoothaim.fovcheck.draw&&this.drawFOV(this.config.smoothaim.fovcheck)}inputTick(){this.aimbotTarget&&this.aimbot(this.aimbotTarget)}},V=F});var J={};function X(){if(D)return;D=!0,String.prototype.replaceAll||(String.prototype.replaceAll=function(n,o){return Object.prototype.toString.call(n).toLowerCase()==="[object regexp]"?this.replace(n,o):this.replace(new RegExp(n,"g"),o)}),window.renderers=[];let k=window.TextDecoder.prototype.decode,e=window.TextDecoder,t=0;Object.defineProperty(window,"TextDecoder",{configurable:!0,get(){return t++,t>10?e:class extends e{decode(n,o){let l=k.apply(this,arguments);return typeof l=="string"&&l.length>6e5&&(l=l.replaceAll(/([ïíìiî]+)\[['`"](HELPER|addDeathMarker|shoSpdLines)['`"]\]/gi,"((window.renderers.includes($1) ? null : window.renderers.push($1)), $1).$2")),l}}}});let i=window.setInterval(()=>{window.renderers.length&&(new V(window.renderers[0]),window.clearInterval(i))},0)}var D,R=K(()=>{A();D=!1;window.location.protocol.startsWith("http")&&Promise.resolve().then(()=>X())});var G={};var $=K(()=>{});window.location.protocol.startsWith("http")?Promise.resolve().then(()=>(R(),J)):Promise.resolve().then(()=>($(),G));})();
