// ==UserScript==
// @name         Krunkceptiv
// @version      1.0.0
// @description  A krunker cheat
// @author       used to be used to be z3db0y
// @match        *://*.krunker.io/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=krunker.io
// @grant        none
// @run-at       document-start
// ==/UserScript==
(()=>{var S=(l,e)=>()=>(l&&(e=l(l=0)),e);var G,q=S(()=>{G=`<div id="Krunkceptiv">\r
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
                        <div class="select">\r
                            <div class="inner">\r
                                <div class="title" onclick="this.parentElement.parentElement.classList.toggle('open')">Mode -&nbsp;<span>Always</span></div>\r
                                <div class="options" id="Krunkceptiv.smoothaim.mode" onclick="\r
                                    var children = Array.from(this.children);\r
                                    var child = event.target.closest('span');\r
                                    var childI = children.findIndex(x => x.isSameNode(child));\r
                                    if(childI === -1) return;\r
\r
                                    for(let i = 0; i < children.length; i++) {\r
                                        if(childI == i) children[i].classList.add('selected');\r
                                        else children[i].classList.remove('selected');\r
                                    }\r
\r
                                    this.parentElement.children[0].children[0].textContent = child.textContent;\r
                                    Krunkceptiv.set('smoothaim.mode', child.dataset.value);\r
                                ">\r
                                    <span class="selected" data-value="always">Always</span>\r
                                    <span data-value="scope">On Aim</span>\r
                                    <span data-value="shoot">On Shoot</span>\r
                                </div>\r
                            </div>\r
                        </div>\r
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
                    <div class="sectionTitle noarrow" id="Krunkceptiv.autoReload" onclick="\r
                        Krunkceptiv.toggle('autoReload');\r
                        this.classList.toggle('on');\r
                    ">Auto Reload</div>\r
                </div>\r
                <div class="section">\r
                    <div class="sectionTitle noarrow" id="Krunkceptiv.yvelBhop" onclick="\r
                        Krunkceptiv.toggle('yvelBhop');\r
                        this.classList.toggle('on');\r
                    ">Auto Bhop</div>\r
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
        opacity: 0;\r
        pointer-events: none;\r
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
</style>`});var j,X=S(()=>{j={menuBind:"ShiftRight"}});function A(){let l=new Uint8Array(12);if(typeof crypto<"u"&&crypto.getRandomValues)crypto.getRandomValues(l);else for(let e=0;e<l.length;e++)l[e]=Math.floor(Math.random()*256);return"_"+Array.from(l,e=>e.toString(36).padStart(2,"0")).join("")}var V=S(()=>{});function me(l){try{return JSON.parse(l)}catch{}try{return JSON.parse(atob(l))}catch{}return null}function he(l){return l&&typeof l=="object"&&l.esp&&typeof l.esp=="object"&&l.silentaim&&typeof l.silentaim=="object"&&l.smoothaim&&typeof l.smoothaim=="object"&&l.tracers&&typeof l.tracers=="object"}function ue(){let l=[];try{for(let e=0;e<localStorage.length;e++){let t=localStorage.key(e);if(!t)continue;let i=localStorage.getItem(t);if(!i)continue;let n=me(i);he(n)&&l.push({key:t,config:n})}}catch{}return l}function ge(l){let e=l instanceof Uint8Array?l:new Uint8Array(l),t=new DataView(e.buffer,e.byteOffset,e.byteLength),i=new TextDecoder,n=0,s=u=>{if(n+u>e.length)throw new RangeError("Incomplete MessagePack value")},o=u=>{s(u);let r=e.subarray(n,n+u);return n+=u,r},d=u=>i.decode(o(u)),p=u=>{let r=new Array(u);for(let E=0;E<u;E++)r[E]=K();return r},f=u=>{let r={};for(let E=0;E<u;E++)r[String(K())]=K();return r},g=()=>{s(8);let u=t.getUint32(n),r=t.getUint32(n+4);return n+=8,u*4294967296+r},x=()=>{s(8);let u=t.getInt32(n),r=t.getUint32(n+4);return n+=8,u*4294967296+r},k=u=>(s(u+1),{type:t.getInt8(n++),data:o(u)});function K(){s(1);let u=e[n++];if(u<=127)return u;if(u>=224)return u-256;if((u&224)===160)return d(u&31);if((u&240)===144)return p(u&15);if((u&240)===128)return f(u&15);switch(u){case 192:return null;case 194:return!1;case 195:return!0;case 196:return s(1),o(e[n++]);case 197:s(2);{let r=t.getUint16(n);return n+=2,o(r)}case 198:s(4);{let r=t.getUint32(n);return n+=4,o(r)}case 199:return s(1),k(e[n++]);case 200:s(2);{let r=t.getUint16(n);return n+=2,k(r)}case 201:s(4);{let r=t.getUint32(n);return n+=4,k(r)}case 202:s(4);{let r=t.getFloat32(n);return n+=4,r}case 203:s(8);{let r=t.getFloat64(n);return n+=8,r}case 204:return s(1),e[n++];case 205:s(2);{let r=t.getUint16(n);return n+=2,r}case 206:s(4);{let r=t.getUint32(n);return n+=4,r}case 207:return g();case 208:return s(1),t.getInt8(n++);case 209:s(2);{let r=t.getInt16(n);return n+=2,r}case 210:s(4);{let r=t.getInt32(n);return n+=4,r}case 211:return x();case 212:return k(1);case 213:return k(2);case 214:return k(4);case 215:return k(8);case 216:return k(16);case 217:return s(1),d(e[n++]);case 218:s(2);{let r=t.getUint16(n);return n+=2,d(r)}case 219:s(4);{let r=t.getUint32(n);return n+=4,d(r)}case 220:s(2);{let r=t.getUint16(n);return n+=2,p(r)}case 221:s(4);{let r=t.getUint32(n);return n+=4,p(r)}case 222:s(2);{let r=t.getUint16(n);return n+=2,f(r)}case 223:s(4);{let r=t.getUint32(n);return n+=4,f(r)}default:throw new TypeError(`Unsupported MessagePack prefix: ${u}`)}}return K()}function ve(l){if(Array.isArray(l)){if(l[0]==="cd"&&l[1]&&typeof l[1]=="object"){for(let e of Object.keys(L))delete L[e];Object.assign(L,l[1])}else if(l[0]==="cda"){let e=l[1];if(e==null)return;l[2]?L[e]=l[2]:delete L[e]}}}function ye(l){let e=t=>{if(!(t instanceof ArrayBuffer)||t.byteLength===0)return;let i=t.byteLength>2?[t.byteLength-2,t.byteLength]:[t.byteLength];for(let n of i)try{let s=ge(new Uint8Array(t,0,n));ve(s);return}catch{}};l?.data instanceof ArrayBuffer?e(l.data):typeof Blob<"u"&&l?.data instanceof Blob&&l.data.arrayBuffer().then(e).catch(()=>{})}var m,Q,I,M,ce,le,re,B,R,de,O,$,pe,fe,L,J,z,Z,ee=S(()=>{q();X();V();m=A(),Q=A(),I=m.slice(1),M=`data-${I}-class-revealed`,ce=`data-${I}-original-text`,le=`data-${I}-original-src`,re=`data-${I}-generated`,B=`${I}OriginalText`,R=`${I}OriginalSrc`,de=`${I}Generated`;O=ue(),$=O.length?O[O.length-1].config:null;if($)try{localStorage.setItem(Q,btoa(JSON.stringify($)))}catch{}for(let l of O)try{localStorage.removeItem(l.key)}catch{}try{localStorage.removeItem("Krunkceptiv"),localStorage.removeItem("kontraceptiv")}catch{}pe=["Triggerman","Hunter","Run N Gun","Spray N Pray","Vince","Detective","Marksman","Rocketeer","Agent","Runner","Deagler","Bowman","Commando","Trooper","Survivor","Infiltrator"],fe=["icon_2","icon_1","icon_4","icon_7","icon_6","icon_5","icon_8","icon_9","icon_10","icon_0","icon_11","icon_14","icon_15","icon_19","icon_20","icon_29"],L={};J=!1;(function(){if(J||!window.WebSocket)return;J=!0;let e=window.WebSocket,t=function(i,n){let s=n!==void 0?new e(i,n):new e(i);return s.addEventListener("message",ye),s};t.prototype=e.prototype,t.CONNECTING=e.CONNECTING,t.OPEN=e.OPEN,t.CLOSING=e.CLOSING,t.CLOSED=e.CLOSED,window.WebSocket=t})();z=class{overlay;game;controls;renderer;THREE;config;aimbotTarget;me;canBeSeenKey;ctx;canBeSeen=Symbol("canBeSeen");inputsHooked=Symbol("inputsHooked");adsFovHooked=Symbol("adsFovHooked");gameRenderHooked=Symbol("gameRenderHooked");tracerLine=Symbol("tracerLine");lastObjectLength;lastWallbangs;inputs;constructor(e){let t=$||{};this.config=this.deepMerge({esp:{enabled:!1,boxes:!1,nametags:!1,color:"#ffffff"},wallbangs:!1,autoReload:!1,yvelBhop:!1,noAdsFov:!1,enemyClasses:!1,silentaim:{enabled:!1,fovcheck:{enabled:!1,draw:!1,type:0,size:.5,color:"#ffffff",thickness:2}},smoothaim:{enabled:!1,mode:"always",x:.5,y:.5,fovcheck:{enabled:!1,draw:!1,type:0,size:.5,color:"#ffffff",thickness:2}},tracers:{enabled:!1,color:"#ffffff",visibleOnly:!1},uiVisible:!0,tabPositions:{},openTabs:[],openSections:[]},t),this.saveConfig(),this.overlay=e,this.ctx=this.overlay.canvas.getContext("2d"),e.render=new Proxy(e.render,{apply:(a,c,h)=>{if(this.game=h[1],this.controls=h[2],this.renderer=h[3],this.THREE=h[3].THREE,this.me=h[4],h[3][this.adsFovHooked]||(h[3][this.adsFovHooked]=!0,h[3].adsFov=new Proxy(h[3].adsFov,{get:(y,b)=>{let w=parseInt(b.toString());return isNaN(w)?y[b]:w>=0&&w<y.length&&this.config.noAdsFov?0:y[b]}})),h[3][this.gameRenderHooked]||(h[3][this.gameRenderHooked]=!0,h[3].renderer.render=new Proxy(h[3].renderer.render,{apply:(y,b,w)=>(this.gameFrame(),y.apply(b,w))})),!this.canBeSeenKey&&this.me){let y=Object.keys(this.me);this.canBeSeenKey=y[y.indexOf("propID")+1]}if(this.me&&!this.me[this.inputsHooked]){this.me[this.inputsHooked]=!0;let y=Object.keys(this.me),b=y[y.indexOf("resetMeleeAnim")+1];this.me[b]=new Proxy(this.me[b],{apply:(w,C,T)=>(this.inputs=T[0],this.inputTick(),w.apply(C,T))})}let v=a.apply(c,h);return this.overlayFrame(),v}});let i={get:(a,c)=>{c||(c=this.config);let h=a.split(".");return h.length==1?c[a]:i.get(h.slice(1).join("."),c[h[0]])},set:(a,c,h)=>{h||(h=this.config);let v=a.split(".");if(v.length==1)h[a]=c,this.saveConfig();else return i.set(v.slice(1).join("."),c,h[v[0]])},toggle:(a,c)=>{c||(c=this.config);let h=a.split(".");if(h.length==1)c[a]=!c[a],this.saveConfig();else return i.toggle(h.slice(1).join("."),c[h[0]])},dragTab:a=>{if(a.target.classList.contains("minimize"))return;let c=a.target.parentElement;c&&c?.classList.contains("header")&&(c=c?.parentElement);let h=c?.parentElement,v=c?.getBoundingClientRect();if(!c||!v||!h)return;let y={x:a.clientX-v.left-v.width/2,y:a.clientY-v.top},b=C=>{if(!c||!h)return;let T=C.clientX-y.x,Y=C.clientY-y.y;this.config.tabPositions[Array.from(h.children).findIndex(se=>se.isSameNode(c))]=[T,Y],this.saveConfig(),c.style.left=T+"px",c.style.top=Y+"px"},w=C=>{document.removeEventListener("mousemove",b),document.removeEventListener("mouseup",w)};document.addEventListener("mousemove",b),document.addEventListener("mouseup",w)},toggleSection:a=>{a.parentElement?.classList.toggle("open");let c=a.id.startsWith(m)?a.id.slice(m.length):a.id;this.config.openSections.includes(c)?this.config.openSections.splice(this.config.openSections.indexOf(c),1):this.config.openSections.push(c),this.saveConfig()},toggleTab:a=>{let c=a.target.parentElement;if(!c)return;let h=c.parentElement;if(!h)return;let v=Array.from(h.children).findIndex(b=>b.isSameNode(c)),y=document.getElementById(m+"-module-container");y&&(this.config.openTabs.includes(v)?(this.config.openTabs.splice(this.config.openTabs.indexOf(v),1),this.saveConfig(),y.children[v].classList.add("hidden"),c.classList.remove("open")):(this.config.openTabs.push(v),this.saveConfig(),y.children[v].classList.remove("hidden"),c.classList.add("open")))}};window[m]=i;let n=document.createElement("div");n.innerHTML=G.replaceAll("Krunkceptiv",m),document.body.insertAdjacentElement("afterbegin",n);let s=document.getElementById(m+"");if(s){let a=this.config.uiVisible!==!1;s.style.transition=".5s",s.style.opacity=a?"1":"0",s.style.pointerEvents=a?"all":"none",s.style.display=a?"":"none"}document.addEventListener("keydown",a=>{if(!a.repeat&&(a.key===j.menuBind||a.code===j.menuBind)&&s){let c=s.style.display==="none";c?(s.style.display="",s.style.opacity="1",s.style.pointerEvents="all"):(s.style.opacity="0",s.style.pointerEvents="none",s.style.display="none"),this.config.uiVisible=c,this.saveConfig()}});let o=document.getElementById(m+"-module-container");if(o)for(let a=0;a<o.children.length;a++){let c=o.children[a];this.config.tabPositions[a]&&(c.style.left=this.config.tabPositions[a][0]+"px",c.style.top=this.config.tabPositions[a][1]+"px"),this.config.openTabs.includes(a)&&c.classList.remove("hidden")}let d=document.getElementById(m+"-nav");if(d)for(let a=0;a<d.children.length;a++){let c=d.children[a];this.config.openTabs.includes(a)&&c.classList.add("open")}for(let a=0;a<this.config.openSections.length;a++){let c=this.config.openSections[a];document.getElementById(m+c)?.parentElement?.classList.add("open")}if(this.config.esp.enabled&&document.getElementById(m+".esp.enabled")?.classList.add("on"),this.config.esp.boxes){let a=document.getElementById(m+".esp.boxes");a&&(a.checked=!0)}if(this.config.esp.nametags){let a=document.getElementById(m+".esp.nametags");a&&(a.checked=!0)}let p=document.getElementById(m+".esp.color");p&&(p.value=this.config.esp.color),this.config.noAdsFov&&document.getElementById(m+".noAdsFov")?.classList.add("on"),this.config.tracers.enabled&&document.getElementById(m+".tracers.enabled")?.classList.add("on");let f=document.getElementById(m+".tracers.color");f&&(f.value=this.config.tracers.color);let g=document.getElementById(m+".tracers.visibleOnly");g&&this.config.tracers.visibleOnly&&(g.checked=!0),this.config.silentaim.enabled&&document.getElementById(m+".silentaim.enabled")?.classList.add("on");let x=document.getElementById(m+".silentaim.fovcheck.enabled");x&&this.config.silentaim.fovcheck.enabled&&(x.checked=!0),document.getElementById(m+".silentaim.fovcheck.type")?.children[this.config.silentaim.fovcheck.type]?.dispatchEvent(new Event("click",{bubbles:!0}));let k=document.getElementById(m+".silentaim.fovcheck.draw");k&&this.config.silentaim.fovcheck.draw&&(k.checked=!0);let K=document.getElementById(m+".silentaim.fovcheck.color");K&&(K.value=this.config.silentaim.fovcheck.color);let u=document.getElementById(m+".silentaim.fovcheck.size");u&&(u.value=this.config.silentaim.fovcheck.size.toString(),u.dispatchEvent(new Event("input")));let r=document.getElementById(m+".silentaim.fovcheck.thickness");r&&(r.value=this.config.silentaim.fovcheck.thickness.toString(),r.dispatchEvent(new Event("input"))),this.config.smoothaim.enabled&&document.getElementById(m+".smoothaim.enabled")?.classList.add("on");let E=document.getElementById(m+".smoothaim.x");E&&(E.value=this.config.smoothaim.x.toString(),E.dispatchEvent(new Event("input")));let H=document.getElementById(m+".smoothaim.y");H&&(H.value=this.config.smoothaim.y.toString(),H.dispatchEvent(new Event("input")));let _=document.getElementById(m+".smoothaim.mode");if(_){let a=this.config.smoothaim.mode||"always",c=Array.from(_.children),h=c.find(v=>v.dataset.value===a)||c[0];if(c.forEach(v=>v.classList.toggle("selected",v===h)),h){let v=_.parentElement?.children[0]?.children[0];v&&(v.textContent=h.textContent||"")}}let D=document.getElementById(m+".smoothaim.fovcheck.enabled");D&&this.config.smoothaim.fovcheck.enabled&&(D.checked=!0),document.getElementById(m+".smoothaim.fovcheck.type")?.children[this.config.smoothaim.fovcheck.type]?.dispatchEvent(new Event("click",{bubbles:!0}));let W=document.getElementById(m+".smoothaim.fovcheck.draw");W&&this.config.smoothaim.fovcheck.draw&&(W.checked=!0);let U=document.getElementById(m+".smoothaim.fovcheck.color");U&&(U.value=this.config.smoothaim.fovcheck.color);let F=document.getElementById(m+".smoothaim.fovcheck.size");F&&(F.value=this.config.smoothaim.fovcheck.size.toString(),F.dispatchEvent(new Event("input")));let N=document.getElementById(m+".smoothaim.fovcheck.thickness");N&&(N.value=this.config.smoothaim.fovcheck.thickness.toString(),N.dispatchEvent(new Event("input"))),this.config.wallbangs&&document.getElementById(m+".wallbangs")?.classList.add("on"),this.config.autoReload&&document.getElementById(m+".autoReload")?.classList.add("on"),this.config.yvelBhop&&document.getElementById(m+".yvelBhop")?.classList.add("on"),this.config.enemyClasses&&document.getElementById(m+".enemyClasses")?.classList.add("on"),this.initEnemyClassReveal()}saveConfig(){try{localStorage.setItem(Q,btoa(JSON.stringify(this.config)))}catch{}}deepMerge(e,t){if(!e||!t)return t||e;for(let i in t)typeof t[i]=="object"&&t[i]?(e[i]||(e[i]=Array.isArray(t[i])?[]:{}),this.deepMerge(e[i],t[i])):e[i]=t[i];return e}inFrustum(e){if(!this.renderer)return!1;let t=this.renderer.frustum.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}screenPos(e,t=0){return this.renderer?(e=e.clone(),e.y+=t,e.project(this.renderer.camera),e.x=(e.x+1)*.5*this.overlay.canvas.width,e.y=-(e.y-1)*.5*this.overlay.canvas.height,e):e.clone()}normalize(e){return(e+Math.PI)%(Math.PI*2)-Math.PI}smoothnessMultiplier(e){return e<=0?1:e>1?.01/e:1-Math.log10(e*9+1)*.99}smoothAimActive(){let e=this.config.smoothaim.mode;return e==="scope"?!!this.inputs?.[6]:e==="shoot"?!!this.inputs?.[5]:!0}esp(e){if(!this.ctx||!this.config.esp.enabled||e.isYou||!e.active||!e.objInstances||!this.inFrustum(e.objInstances?.position)||this.me?.team&&this.me.team===e.team)return;let t=this.screenPos(e.objInstances.position),i=this.screenPos(e.objInstances.position,e.height),n=this.screenPos(e.objInstances.position,e.height-e.crouchVal*3),s=~~(t.y-n.y),o=~~(t.y-i.y)*.6;this.ctx.save(),this.config.esp.boxes&&(this.ctx.lineWidth=3,this.ctx.strokeStyle="#000000",this.ctx.strokeRect(n.x-o/2,n.y,o,s),this.ctx.lineWidth=2,this.ctx.strokeStyle=this.config.esp.color,this.ctx.strokeRect(n.x-o/2,n.y,o,s)),this.ctx.restore()}anglesTo(e,t,i){return[Math.atan2(e.x-t.x,e.z-t.z),Math.atan2(t.y-e.y,Math.hypot(e.x-t.x,e.z-t.z))-(i||0)]}aimbot(e){let t=this.me?.objInstances?.position.clone(),i=e.player.objInstances?.position.clone();if(!this.me||!t||!i||!this.controls)return;t.y+=this.me.height,i.y+=e.player.height-e.player.crouchVal*3+.5;let n=this.anglesTo(t,i,this.me.recoilAnimY*.3);if(this.me.didShoot&&(this.inputs[5]=0),this.config.silentaim.enabled&&(!this.config.silentaim.fovcheck.enabled||this.inFOV(e.player,this.config.silentaim.fovcheck.type,this.config.silentaim.fovcheck.size))&&this.inputs[5]&&!this.me.didShoot&&(this.inputs[3]=n[0]*1e3,this.inputs[2]=n[1]*1e3),this.config.smoothaim.enabled&&this.smoothAimActive()&&(!this.config.smoothaim.fovcheck.enabled||this.inFOV(e.player,this.config.smoothaim.fovcheck.type,this.config.smoothaim.fovcheck.size))){let s=this.controls.object.rotation.y,o=this.controls.pchObjc.rotation.x,d=this.smoothnessMultiplier(this.config.smoothaim.x),p=this.smoothnessMultiplier(this.config.smoothaim.y),f=Math.atan2(Math.sin(n[0]-s),Math.cos(n[0]-s)),g=Math.atan2(Math.sin(n[1]-o),Math.cos(n[1]-o));this.controls.object.rotation.y=s+f*d,this.controls.pchObjc.rotation.x=o+g*p}}aimbotCalc(e,t){if(!this.me?.objInstances||!e.active||!e.objInstances||!e.canBeSeen||this.me.team&&this.me.team===e.team)return t;let i=this.me?.objInstances?.position.distanceTo(e.objInstances?.position),n=t?i>t.maxDistance?i:t.maxDistance:i,s=this.me.health,o=t?s>t.maxHealth?s:t.maxHealth:s,d=0;this.config.silentaim.enabled&&(!this.config.silentaim.fovcheck.enabled||this.inFOV(e,this.config.silentaim.fovcheck.type,this.config.silentaim.fovcheck.size))&&d++,this.config.smoothaim.enabled&&(!this.config.smoothaim.fovcheck.enabled||this.inFOV(e,this.config.smoothaim.fovcheck.type,this.config.smoothaim.fovcheck.size))&&d++;let p=t?t.fovCount:0;if(d>p&&d>0)return{player:e,distance:i,fovCount:d,health:s,maxDistance:n,maxHealth:o};if(d==p&&d>0){let f=t?1-t.distance/n:-1,g=1-i/n;if(g>f)return{player:e,distance:i,maxDistance:n,health:s,maxHealth:o,fovCount:d};if(g==f){let x=t?1-t.health/o:-1;if(1-s/o>x)return{player:e,distance:i,health:s,maxDistance:n,maxHealth:o,fovCount:d}}}return t}inFOV(e,t,i){return t==0&&e.objInstances?this.inFrustum(e.objInstances.position)&&(()=>{let n=this.screenPos(e.objInstances.position),s=this.screenPos(e.objInstances.position,e.height),o=this.screenPos(e.objInstances.position,e.height-e.crouchVal*3),d=~~(n.y-s.y)*.6,p={min:{x:n.x-d/2,y:o.y},max:{x:n.x+d/2,y:n.y}},f={x:this.overlay.canvas.width/2,y:this.overlay.canvas.height/2},g=Math.min(window.innerHeight,window.innerWidth)*i*.5,x=p.min.x>f.x?p.min.x:f.x>p.max.x?p.max.x:f.x,k=p.min.y>f.y?p.min.y:f.y>p.max.y?p.max.y:f.y;return g**2>=(f.x-x)**2+(f.y-k)**2})():t==1&&e.objInstances?this.inFrustum(e.objInstances.position):!1}drawFOV(e){if(this.ctx&&e.type==0){let t=Math.min(window.innerHeight,window.innerWidth)*e.size*.5;this.ctx.save(),this.ctx.strokeStyle=e.color,this.ctx.lineWidth=e.thickness,this.ctx.beginPath(),this.ctx.arc(this.overlay.canvas.width/2,this.overlay.canvas.height/2,t,0,2*Math.PI),this.ctx.stroke(),this.ctx.closePath(),this.ctx.restore()}}tracerLines=[];tracers(e,t){if(!this.renderer)return;let i=this.tracerLines.find(p=>p.playerId==e.id);if((!e.active||this.me?.team&&this.me.team===e.team)&&i&&(this.renderer.scene.remove(i.object),this.tracerLines.splice(this.tracerLines.indexOf(i),1),i=null),!this.controls||!this.THREE||!e.active||e.isYou||this.me?.team&&this.me.team===e.team||!e.objInstances)return;let n=e.objInstances.position.clone(),s=this.renderer.camera,o=n.clone().applyMatrix4(s.matrixWorldInverse);if(o.z>=0){let p=Math.hypot(o.x,o.y)||1,f=o.x/p,g=o.y/p;o.x===0&&o.y===0&&(f=1),n.set(f*1e3,g*1e3,-1).applyMatrix4(s.matrixWorld)}let d=[t,n];i||(i={playerId:e.id,object:new this.THREE.Line},i.object.frustumCulled=!1,i.object.renderOrder=9999,i.object.material.transparent=!0,i.object.material.depthTest=!1,i.object.material.depthWrite=!1,i.object.material.fog=!1,this.renderer.scene.add(i.object),this.tracerLines.push(i)),i.object.visible=this.config.tracers.visibleOnly?e.canBeSeen:!0,i.object.geometry.setFromPoints(d),i.object.material.color.set(this.config.tracers.color),i.object.material.needsUpdate=!0}gameFrame(){if(!this.game||!this.renderer||!this.controls||!this.THREE)return;let e=this.game?.players.list,t=[...this.tracerLines],i=new this.THREE.Vector3,n=new this.THREE.Vector3(0,0,0);if(this.renderer.camera.getWorldPosition(i),this.renderer.camera.getWorldDirection(n),i.add(n),this.config.tracers.enabled)for(let s=0;s<e.length;s++){this.tracers(e[s],i);let o=t.findIndex(d=>d.playerId==e[s].id);o>=0&&t.splice(o,1)}for(let s=0;s<t.length;s++)this.tracerLines.splice(this.tracerLines.indexOf(t[s]),1),this.renderer?.scene.remove(t[s].object)}overlayFrame(){if(!this.game)return;this.me||(this.lastWallbangs=!this.lastWallbangs);let e=this.game.players.list,t=null,i=this.game.map.manager.objects;if(this.lastObjectLength!=i.length||this.lastWallbangs!==this.config.wallbangs)for(let n=0;n<i.length;n++)i[n].penetrable&&(i[n].transparent=this.config.wallbangs);this.lastObjectLength=i.length,this.lastWallbangs=this.config.wallbangs;for(let n=0;n<e.length;n++){let s=e[n];try{Object.defineProperty(s,"canBeSeen",{get:()=>s[this.canBeSeen],set:o=>s[this.canBeSeen]=o}),this.canBeSeenKey&&Object.defineProperty(s,this.canBeSeenKey,{get:()=>this.config.esp.enabled&&this.config.esp.nametags?!0:s[this.canBeSeen],set:o=>s[this.canBeSeen]=o})}catch{}this.esp(s),t=this.aimbotCalc(s,t)}this.aimbotTarget=t,this.config.silentaim.enabled&&this.config.silentaim.fovcheck.enabled&&this.config.silentaim.fovcheck.draw&&this.drawFOV(this.config.silentaim.fovcheck),this.config.smoothaim.enabled&&this.config.smoothaim.fovcheck.enabled&&this.config.smoothaim.fovcheck.draw&&this.drawFOV(this.config.smoothaim.fovcheck)}enemyClassTimer=null;getEnemyClassInfo(e,t){let i=Number(t?.c??t?.classIndex??t?.classId??t?.classID);if(!Number.isInteger(i)||i<0)return null;let s=(e?.classConfig||e?.classes||window.__ui?.classConfig||[])[i],o=t.loadout?.[0]??s?.loadout?.[0],d=e?.weaponConfig?.[o]||t.weapon;return{classIndex:i,className:s?.name||pe[i]||`Class ${i}`,weaponIcon:typeof d?.icon=="string"?d.icon:fe[i]||""}}getEnemyClassSyncedEnemies(e){return Object.values(L).filter(t=>t&&t.a&&Number(t.t)===e&&this.getEnemyClassInfo(null,t))}getEnemyClassAssetUrl(e,t,i){let n=`/textures/${t}/`,s=e.querySelector(`img[src*="${n}"]`);try{let o=new URL(s?.src||n+i,location.href),d=o.pathname.indexOf(n);return o.pathname=(d>=0?o.pathname.slice(0,d):"")+n+i,o.href}catch{return n+i}}rememberEnemyClassValue(e,t,i){t in e.dataset||(e.dataset[t]=i||"__empty__")}restoreEnemyClassRow(e){let t=e.querySelector(`.compPLstCl[${ce}]`);t&&(t.textContent=t.dataset[B]==="__empty__"?"":t.dataset[B]||"",delete t.dataset[B]);let i=e.querySelector(`.compPLstIcn[${le}]`);i&&(i.src=i.dataset[R]==="__empty__"?"":i.dataset[R]||"",delete i.dataset[R]),e.querySelectorAll(`.compPlWpIcn[${re}]`).forEach(n=>n.remove()),e.removeAttribute(M)}revealEnemyClassRow(e,t,i,n){let s=this.getEnemyClassInfo(n,i);if(!s)return!1;let o=t.querySelector(".compPLstCl");o&&(this.rememberEnemyClassValue(o,B,o.textContent||""),o.textContent=s.className);let d=t.querySelector(".compPLstIcn");d&&(this.rememberEnemyClassValue(d,R,d.getAttribute("src")||""),d.src=this.getEnemyClassAssetUrl(e,"classes",`icon_${s.classIndex}.png`));let p=t.querySelector(".compPlWepsL, .compPlWepsR");if(p&&s.weaponIcon){let f=p.querySelector(".compPlWpIcn");f||(f=document.createElement("img"),f.className="compPlWpIcn",f.dataset[de]="1",p.appendChild(f));let g=s.weaponIcon.endsWith(".png")?s.weaponIcon:`${s.weaponIcon}.png`;f.src=this.getEnemyClassAssetUrl(e,"weapons",g)}return t.setAttribute(M,String(i.id??i.sid??s.classIndex)),!0}getEnemyClassLocalTeam(e,t,i){let n=i.find(o=>o?.isYou),s=Number(n?.team);return s===1||s===2?s:e.querySelector(".compSwpTmB")?.textContent?.includes("Leave Team")?1:t.querySelector(".compSwpTmB")?.textContent?.includes("Leave Team")?2:0}updateEnemyClasses(){if(!this.config.enemyClasses){document.querySelectorAll(`[${M}]`).forEach(g=>this.restoreEnemyClassRow(g));return}let e=document.getElementById("compPlListL"),t=document.getElementById("compPlListR");if(!e||!t||!e.querySelector(".compPlLitL")&&!t.querySelector(".compPlLitR")){document.querySelectorAll(`[${M}]`).forEach(g=>this.restoreEnemyClassRow(g));return}let i=window.__ui?.Game||this.game,n=i?.players?.list||[],s=this.getEnemyClassLocalTeam(e,t,n);if(!s)return;let o=s===1?2:1,d=this.getEnemyClassSyncedEnemies(o),p=d.length?d:n.filter(g=>g&&!g.isYou&&Number(g.team)===o&&this.getEnemyClassInfo(i,g));Array.from((o===1?e:t).querySelectorAll(o===1?".compPlLitL":".compPlLitR")).forEach((g,x)=>{let k=p[x];k?this.revealEnemyClassRow(document,g,k,i):g.hasAttribute(M)&&this.restoreEnemyClassRow(g)})}initEnemyClassReveal(){this.enemyClassTimer===null&&(this.enemyClassTimer=window.setInterval(()=>{try{this.updateEnemyClasses()}catch{}},100))}autoReloadUntil=0;inputTick(){if(this.config.yvelBhop&&this.me&&this.inputs&&this.inputs[7]&&((this.me.velocity?.y??0)<0?(this.inputs[9]=1,this.inputs[7]=0):(this.inputs[9]=0,this.inputs[7]=this.me.didJump?0:1)),this.config.autoReload&&this.me&&this.inputs){let e=this.me.ammos,t=this.me.loadoutIndex??0;if(Array.isArray(e)&&!e[t]){let i=this.inputs[0]||0;(this.autoReloadUntil===0||i<this.autoReloadUntil)&&(this.inputs[8]=1,this.autoReloadUntil===0&&(this.autoReloadUntil=i+5))}else this.autoReloadUntil=0}this.aimbotTarget&&this.aimbot(this.aimbotTarget)}},Z=z});var be={};function ke(){if(te)return;te=!0,String.prototype.replaceAll||(String.prototype.replaceAll=function(n,s){return Object.prototype.toString.call(n).toLowerCase()==="[object regexp]"?this.replace(n,s):this.replace(new RegExp(n,"g"),s)}),window[P]=[];let l=window.TextDecoder.prototype.decode,e=window.TextDecoder,t=0;Object.defineProperty(window,"TextDecoder",{configurable:!0,get(){return t++,t>10?e:class extends e{decode(n,s){let o=l.apply(this,arguments);return typeof o=="string"&&o.length>6e5&&(o=o.replaceAll(/([ïíìiî]+)\[['`"](HELPER|addDeathMarker|shoSpdLines)['`"]\]/gi,`((window.${P}.includes($1) ? null : window.${P}.push($1)), $1).$2`)),o}}}});let i=window.setInterval(()=>{let n=window[P];n&&n.length&&(new Z(n[0]),window.clearInterval(i))},0)}var te,P,ne=S(()=>{ee();V();te=!1,P=A();window.location.protocol.startsWith("http")&&Promise.resolve().then(()=>ke())});var xe={};var ie=S(()=>{});window.location.protocol.startsWith("http")?Promise.resolve().then(()=>(ne(),be)):Promise.resolve().then(()=>(ie(),xe));})();
