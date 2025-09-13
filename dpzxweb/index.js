function showMessage(n) {
    var t, i;
    if (!mInsMsgDiv) {
        for (mInsMsgDiv = document.createElement("div"),
        mInsMsgDiv.className = "connect_bg",
        t = document.createElement("div"),
        t.className = "loadEffect",
        i = 0,
        i; i < 8; i++)
            t.appendChild(document.createElement("span"));
        mInsMsgTxt = document.createElement("text");
        t.appendChild(mInsMsgTxt);
        mInsMsgDiv.appendChild(t)
    }
    mInsMsgTxt.innerHTML = n;
    mInsMsgDiv.parentNode || document.body.appendChild(mInsMsgDiv)
}
function clearMessage() {
    mInsMsgDiv && mInsMsgDiv.parentNode && mInsMsgDiv.parentNode.removeChild(mInsMsgDiv)
}
function getQuery(n) {
    var i = new RegExp("(^|&)" + n + "=([^&]*)(&|$)","i")
      , t = window.location.search.substr(1).match(i);
    return t != null ? unescape(t[2]) : null
}
function reStartGame() {
    location.href = "?" + (new Date).getTime()
}
function loadAJs(n, t, i) {
    var r = document.createElement("script");
    r.setAttribute("loader", "laya");
    r.setAttribute("type", "text/javascript");
    r.setAttribute("charset", "utf-8");
    document.body.appendChild(r);
    isConch ? (r.onload = function() {
        r.onload = null;
        r.onerror = null;
        i && setTimeout(i, 50)
    }
    ,
    r.onerror = function() {
        r.onload = null;
        r.onerror = null;
        showMessage("加载文件失败【" + n + "】")
    }
    ) : (/^(http)/.test(t) || (t = mLoginVo.ResCdn + t + "?v" + verCur),
    r.addEventListener("load", function() {
        r.removeEventListener("load", arguments.callee, !1);
        r.removeEventListener("error", arguments.callee, !1);
        i && setTimeout(i, 50)
    }, !1),
    r.addEventListener("error", function() {
        showMessage("加载文件失败【" + n + "】");
        r.removeEventListener("load", arguments.callee, !1);
        r.removeEventListener("error", arguments.callee, !1)
    }, !1));
    r.src = t
}
function loadJses(n) {
    var t = 0
      , r = n.length
      , i = function() {
        loadAJs(t, n[t], function() {
            t++;
            t >= r ? clearMessage() : i()
        })
    };
    i()
}
function webInitOss() {
    _clientUpload || (_clientUpload = new OSS.Wrapper({
        region: "oss-alip",
        accessKeyId: "ddAI5sdstq3oPJ17CNhff5Ph",
        accessKeySecret: "yrfSaXdfdPdW3aopfff3GbzlhHq",
        bucket: "apk-det"
    }))
}
function ossCopyUser(n, t) {
    _clientUpload.copy(n, t, {}).then( () => {}
    ).catch( () => {}
    )
}
function delFile(n) {
    try {
        var t = _clientUpload.delete(n);
        console.log(t)
    } catch (i) {
        console.log("删除失败:", n, i)
    }
}
function uploadIcon(n, t, i, r, u) {
    _clientUpload.multipartUpload(n, dataURLtoFile(t, n, i)).then(function(n) {
        u && u.call(r, !0, n)
    }).catch(function() {
        u && u.call(r, !1, {
            name: n
        })
    })
}
function dataURLtoFile(n, t, i) {
    var u = n.split(",");
    u.length > 1 && u.shift();
    for (var f = atob(u.shift()), r = f.length, e = new Uint8Array(r); r--; )
        e[r] = f.charCodeAt(r);
    return new File([e],t,{
        type: i
    })
}
function formatImage(n, t, i, r) {
    mImg64 || (mImg64 = new Image,
    mImgCanvas = document.createElement("canvas"),
    mImgCtx = mImgCanvas.getContext("2d"),
    mImgReader = new FileReader,
    mImgReader.onload = function() {
        mImg64.src = mImgReader.result
    }
    ,
    mImg64.onload = function() {
        var n = mImg64.naturalWidth, u = mImg64.naturalHeight, f, e, s, l, h, o, c;
        mImgCanvas.width = n;
        mImgCanvas.height = u;
        f = n;
        e = u;
        n * u > 2073600 && (s = Math.min(1080 / n, 1920 / u),
        f = s * n >> 0,
        e = s * u >> 0);
        mImgCanvas.width = f;
        mImgCanvas.height = e;
        mImg64.style = "width: " + n + "px; height: " + u + "px";
        mImgCtx.drawImage(mImg64, 0, 0, n, u, 0, 0, f, e);
        l = mImgCanvas.toDataURL("image/png", .8);
        h = "";
        r && (o = 80,
        c = e * (o / f) >> 0,
        mImgCanvas.width = o,
        mImgCanvas.height = c,
        mImgCtx.drawImage(mImg64, 0, 0, n, u, 0, 0, o, c),
        h = mImgCanvas.toDataURL("image/png", .9));
        i && i.call(t, l, f, e, h);
        URL.revokeObjectURL(mImg64.src);
        mImg64.src = ""
    }
    );
    mImgReader.readAsDataURL(n)
}
function createQr(n, t, i) {
    if (!_mQrMaker) {
        var r = document.createElement("div");
        _mQrMaker = new QRCode(r,{
            width: 200,
            height: 200,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.L
        })
    }
    n && (_mQrMaker.clear(),
    _mQrMaker.makeCode(n),
    setTimeout(function() {
        i && i.call(t, _mQrMaker._oDrawing._elImage.src)
    }, 100))
}
function getLoginVo() {
    return mLoginVo
}
function getJsShell() {
    return typeof JsShell != "undefined" ? JsShell : null
}
function StartMainGame() {
    clearTimeout(_did);
    _did = -1;
    var n = "Fio_Game.max.js";
    loadAJs(1, "js/oss.js", function() {
        if (webInitOss(),
        isConch)
            loadAJs(2, n);
        else {
            var t = ["js/qrcode.js", "js/live.js", n];
            t.unshift("js/ct4.js");
            window.AliyunCaptchaConfig = {
                region: "cn",
                prefix: "3ul1oq"
            };
            t.unshift("https://o.alicdn.com/captcha-frontend/aliyunCaptcha/AliyunCaptcha.js");
            loadJses(t)
        }
    })
}
var _st = document.createElement("style"), mInsMsgDiv, mInsMsgTxt, isConch, verCur, VER_CONFIG, _clientUpload, mImg64, mImgCanvas, mImgCtx, mImgReader, _mQrMaker, mLoginVo, mLocation, protocol, mResCdn, tmpHost, tmpPort, tmpWss, tmpPorts, isOther, HmBridge, mBridge, uat, _did;
_st.type = "text/css";
_st.innerHTML = 'body{-ms-touch-action: none;background: #000000;padding: 0;border: 0;margin: 0;height: 100%;overflow:hidden;-webkit-text-size-adjust:none;}.webSelect{position: absolute;opacity: 0;filter:Alpha(opacity=0);border-radius: 4px;background-color: rgba(66,66,66,0.2);white-space: nowrap;font-size: 14px;color: #dfe5f2;z-index: 9999;}.webSelect option{display: inline-block;background: rgba(33,33,33,0.7);}input[type=date]::-webkit-inner-spin-button { visibility: hidden; }input[type=date]::-webkit-clear-button { visibility: hidden; }input[type=date]::-webkit-datetime-edit-fields-wrapper { visibility: hidden; }input[type="date"]::-webkit-calendar-picker-indicator{display: inline-block;width: 100%;height: 100%;background-color: #eee;color: #666;}.qrcode{position: absolute;border-radius: 8px;top: 27%;left: 50%;transform: translate(-50%,0);z-index: 9999;}display.mask_bg{position: fixed;margin: 0;top: 0;right: 0;bottom: 0;left: 0;background-color: rgba(33,33,33,0.3);z-index: 9995;}.GAlert_bg{position: absolute;top: 50%;left: 50%;padding: 8px;transform: translate(-50%,-70%);min-width: 180px;max-width: 80%;min-height: 56px;max-height: 40%;border-radius: 8px;background-color: rgba(255,255,255,1);line-height: 26px;text-align: center;font-size: 16px;color: #101;}.GAlert_hr{margin: 8 0 8 0;border: 0.5px solid #888;}.GAlert_link{letter-spacing: 4;font-weight:bold;color: #06408e;cursor: pointer;}.GMsg_Item{position: absolute;top: 50%;left: 50%;padding: 8px;transform: translate(-50%,-80%);background-color: rgba(0,0,0,0.8);border-radius: 4px;white-space: nowrap;text-align: center;font-size: 16px;color: #5385f8;}.GMsg_Simple{pointer-events:none;position: absolute;max-width: 80%;top: 50%;left: 50%;transform: translate(-50%,0);white-space: nowrap;text-align: center;font-size: 16px;color: #5385f8;}.GMsg_TL{pointer-events:none;position: absolute;padding: 2 4 2 4;max-width: 88%;background-color: rgba(128,128,128,0.7);border-radius: 2px;white-space: nowrap;overflow:hidden;text-align: left;line-height: 1.2;font-size: 12px;color: #dfe5f2;text-shadow:-1px 0 black,0 1px black,1px 0 black,0 -1px black;}.GMsg_Queue{pointer-events:none;position: absolute;left: 50%;padding: 4 10 4 10;transform: translate(-50%,0);width: 88%;max-width: 88%;background-color: rgba(0,0,0,0.5);border-radius: 4px;white-space: nowrap;overflow:hidden;text-align: center;line-height: 1.5;font-size: 16px;color: #dfe5f2;文字黑色描边描边text-shadow:-1px 0 black,0 1px black,1px 0 black,0 -1px black;}.GMsg_MarqueeDiv{position: absolute;pointer-events: none;margin: 0;top: 0;right: 0;left: 0;padding: 2 8 2 8;background-color: rgba(0,0,0,0.6);z-index: 9990;white-space: nowrap;overflow:hidden;line-height: 26px;text-align: left;font-size: 16px;color: #e0e0e0;text-shadow:-1px 0 black,0 1px black,1px 0 black,0 -1px black;}.GMsg_MarqueeText{position: relative;pointer-events:none;}.Reload{position: absolute;right: 0;padding: 2 4 2 4;z-index: 9999;background-color: rgb(130,130,0,0.8);white-space: nowrap;text-align: center;font-size: 14px;color: #b0b0b0;text-shadow:-1px 0 black,0 1px black,1px 0 black,0 -1px black;}Loading*****************************/.connect_bg{position: fixed;margin: 0;top: 0;right: 0;bottom: 0;left: 0;background-color: rgba(0,0,0,0.5);z-index: 9997;}.connect_gif{position: absolute;margin: 0;right: 0;bottom: 0;top: 50%;left: 50%;transform: translate(-50%,-50%);}.loadEffect{pointer-events:none;position: absolute;width: 120px;margin: 0;top: 48%;left: 50%;transform: translate(-50%,0);}   .loadEffect span{display: inline-block;width: 8px;height: 8px;top:32px;border-radius: 100%;background: rgb(0, 204, 0, 0.7);position: relative;-webkit-animation: load 1.2s ease infinite;   }   @-webkit-keyframes load{0%{opacity: 1;}100%{opacity: 0.2;}}.loadEffect span:nth-child(1){left: 0px;-webkit-animation-delay:0.13s;}.loadEffect span:nth-child(2){left: 8px;-webkit-animation-delay:0.26s;}\t.loadEffect span:nth-child(3){left: 16px;-webkit-animation-delay:0.39s;}.loadEffect span:nth-child(4){left: 24px;-webkit-animation-delay:0.52s;}.loadEffect span:nth-child(5){left: 32px;-webkit-animation-delay:0.65s;}.loadEffect span:nth-child(6){left: 40px;-webkit-animation-delay:0.78s;}.loadEffect span:nth-child(7){left: 48px;-webkit-animation-delay:0.91s;}.loadEffect span:nth-child(8){left: 56px;-webkit-animation-delay:1.04s;}.loadEffect text{position: absolute;width: auto;top: 0px;left: 50%;transform: translate(-50%,0);background-color:transparent;-webkit-animation-delay:2s;white-space: nowrap;text-align: center;font-size: 16px;color: rgb(0, 204, 0);text-shadow:-1px 0 black,0 1px black,1px 0 black,0 -1px black;}';
document.getElementsByTagName("head").item(0).appendChild(_st);
window.isMuted = 0;
window.ConchRenderType = 6;
isConch = window.conch;
verCur = 250808142550;
VER_CONFIG = {
    "lunch/114.png": 52,
    "lunch/144.png": 52,
    "lunch/57.png": 52,
    "lunch/72.png": 52,
    "lunch/load.jpg": 50,
    "lunch/loadTip.png": 50,
    "lunch/loginTip.png": 50,
    "lunch/logo.png": 50,
    "lunch/sceneBg.png": 50,
    "lunch/winBg.png": 50,
    "lunch/login.jpg": 50,
    "res/faceIcons.atlas": 52,
    "res/sysIcons.atlas": 52,
    "res/faceIcons.png": 52,
    "res/sysIcons.png": 52,
    "res/Arial.ttf": 52,
    "res/assImgs/club_block.png": 52,
    "res/assImgs/deskBg_1.jpg": 50,
    "res/assImgs/deskBg_2.jpg": 50,
    "res/assImgs/deskBg_3.jpg": 50,
    "res/assImgs/deskBg_4.jpg": 50,
    "res/assImgs/img_ivtFrds.png": 50,
    "res/assImgs/kfqr_dpt.png": 50,
    "res/assImgs/kfqr_gf.png": 50,
    "res/assImgs/kf_home.png": 51,
    "res/assImgs/match_share.png": 50,
    "res/dragons/101.sk": 52,
    "res/dragons/102.sk": 52,
    "res/dragons/111.sk": 52,
    "res/dragons/112.sk": 52,
    "res/dragons/1122.sk": 52,
    "res/dragons/113.sk": 52,
    "res/dragons/114.sk": 52,
    "res/dragons/115.sk": 52,
    "res/dragons/116.sk": 52,
    "res/dragons/201.sk": 52,
    "res/dragons/202.sk": 52,
    "res/dragons/203.sk": 52,
    "res/dragons/204.sk": 52,
    "res/dragons/205.sk": 52,
    "res/dragons/251.sk": 52,
    "res/dragons/252.sk": 52,
    "res/dragons/253.sk": 52,
    "res/dragons/254.sk": 52,
    "res/dragons/255.sk": 52,
    "res/dragons/80.sk": 52,
    "res/dragons/81.sk": 52,
    "res/dragons/82.sk": 52,
    "res/dragons/83.sk": 52,
    "res/dragons/84.sk": 52,
    "res/dragons/85.sk": 52,
    "res/dragons/86.sk": 52,
    "res/dragons/87.sk": 52,
    "res/dragons/901.sk": 52,
    "res/dragons/902.sk": 52,
    "res/dragons/903.sk": 52,
    "res/dragons/905.sk": 52,
    "res/dragons/906.sk": 52,
    "res/dragons/907.sk": 52,
    "res/dragons/908.sk": 52,
    "res/dragons/909.sk": 52,
    "res/dragons/980.sk": 52,
    "res/dragons/101.png": 52,
    "res/dragons/102.png": 52,
    "res/dragons/111.png": 52,
    "res/dragons/112.png": 52,
    "res/dragons/1122.png": 52,
    "res/dragons/113.png": 52,
    "res/dragons/114.png": 52,
    "res/dragons/115.png": 52,
    "res/dragons/116.png": 52,
    "res/dragons/201.png": 52,
    "res/dragons/251.png": 52,
    "res/dragons/252.png": 52,
    "res/dragons/253.png": 52,
    "res/dragons/254.png": 52,
    "res/dragons/255.png": 52,
    "res/dragons/80.png": 52,
    "res/dragons/81.png": 52,
    "res/dragons/82.png": 52,
    "res/dragons/83.png": 52,
    "res/dragons/84.png": 52,
    "res/dragons/85.png": 52,
    "res/dragons/86.png": 52,
    "res/dragons/87.png": 52,
    "res/dragons/901.png": 52,
    "res/dragons/902.png": 52,
    "res/dragons/903.png": 52,
    "res/dragons/905.png": 52,
    "res/dragons/906.png": 52,
    "res/dragons/907.png": 52,
    "res/dragons/908.png": 52,
    "res/dragons/909.png": 52,
    "res/dragons/980.png": 52,
    "res/langs/lang_86.txt": 50,
    "res/Particles/allIn.part": 52,
    "res/Particles/allIn_bg.png": 52,
    "res/Particles/base.png": 52,
    "res/Particles/cd.part": 52,
    "res/sound/1.mp3": 52,
    "res/sound/1.ogg": 52,
    "res/sound/100.mp3": 52,
    "res/sound/100.ogg": 52,
    "res/sound/101.mp3": 52,
    "res/sound/101.ogg": 52,
    "res/sound/103.mp3": 52,
    "res/sound/103.ogg": 52,
    "res/sound/108.mp3": 52,
    "res/sound/108.ogg": 52,
    "res/sound/109.mp3": 52,
    "res/sound/109.ogg": 52,
    "res/sound/11.mp3": 52,
    "res/sound/11.ogg": 52,
    "res/sound/110.mp3": 52,
    "res/sound/110.ogg": 52,
    "res/sound/12.mp3": 52,
    "res/sound/12.ogg": 52,
    "res/sound/120.mp3": 52,
    "res/sound/120.ogg": 52,
    "res/sound/121.mp3": 52,
    "res/sound/121.ogg": 52,
    "res/sound/2.mp3": 52,
    "res/sound/2.ogg": 52,
    "res/sound/21.mp3": 52,
    "res/sound/21.ogg": 52,
    "res/sound/22.mp3": 52,
    "res/sound/22.ogg": 52,
    "res/sound/23.mp3": 52,
    "res/sound/23.ogg": 52,
    "res/sound/24.mp3": 52,
    "res/sound/24.ogg": 52,
    "res/sound/25.mp3": 52,
    "res/sound/25.ogg": 52,
    "res/sound/26.mp3": 52,
    "res/sound/26.ogg": 52,
    "res/sound/27.mp3": 52,
    "res/sound/27.ogg": 52,
    "res/sound/3.mp3": 52,
    "res/sound/3.ogg": 52,
    "res/sound/4.mp3": 52,
    "res/sound/4.ogg": 52,
    "res/sound/41.mp3": 52,
    "res/sound/41.ogg": 52,
    "res/sound/42.mp3": 52,
    "res/sound/42.ogg": 52,
    "res/sound/43.mp3": 52,
    "res/sound/43.ogg": 52,
    "res/sound/44.mp3": 52,
    "res/sound/44.ogg": 52,
    "res/sound/45.mp3": 52,
    "res/sound/45.ogg": 52,
    "res/sound/46.mp3": 52,
    "res/sound/46.ogg": 52,
    "res/sound/47.mp3": 52,
    "res/sound/47.ogg": 52,
    "res/sound/48.mp3": 52,
    "res/sound/48.ogg": 52,
    "res/sound/5.mp3": 52,
    "res/sound/5.ogg": 52,
    "res/sound/6.mp3": 52,
    "res/sound/6.ogg": 52,
    "res/sound/61.mp3": 52,
    "res/sound/61.ogg": 52,
    "res/sound/62.mp3": 52,
    "res/sound/62.ogg": 52,
    "res/sound/63.mp3": 52,
    "res/sound/63.ogg": 52,
    "res/sound/64.mp3": 52,
    "res/sound/64.ogg": 52,
    "res/sound/65.mp3": 52,
    "res/sound/65.ogg": 52,
    "res/sound/66.mp3": 52,
    "res/sound/66.ogg": 52,
    "res/sound/67.mp3": 52,
    "res/sound/67.ogg": 52,
    "res/sound/68.mp3": 52,
    "res/sound/68.ogg": 52,
    "res/sound/7.mp3": 52,
    "res/sound/7.ogg": 52,
    "res/sound/74.mp3": 52,
    "res/sound/74.ogg": 52,
    "res/sound/75.mp3": 52,
    "res/sound/75.ogg": 52,
    "res/sound/777.mp3": 52,
    "res/sound/777.ogg": 52,
    "res/sound/8.mp3": 52,
    "res/sound/8.ogg": 52,
    "res/sound/990.mp3": 52,
    "res/sound/990.ogg": 52,
    "res/configs/86/lang.txt": 74,
    "res/configs/01/lang.txt": 50,
    "res/configs/86/configs.cfg": 70,
    "res/configs/01/configs.cfg": 50,
    "res/iconFrames.atlas": 57,
    "res/iconFrames.png": 56,
    "res/cards.atlas": 52,
    "res/shops.atlas": 52,
    "res/funds.atlas": 53,
    "res/cards.png": 52,
    "res/cards1.png": 52,
    "res/shops.png": 52,
    "res/funds.png": 53,
    "res/assImgs/mtt_mdcgWin.png": 50,
    "res/assImgs/live_close.png": 1,
    "res/assImgs/img_recharge.png": 1,
    "res/iconFrames1.png": 7,
    "lunch/live_close.png": 3,
    "res/languages/zh/configs/lang.txt": 26,
    "res/languages/zh/configs/configs.cfg": 23,
    "res/languages/zh/mainUi.atlas": 12,
    "res/languages/zh/matches.atlas": 5,
    "res/languages/zh/mainUi.png": 6,
    "res/languages/zh/mainUi1.png": 7,
    "res/languages/zh/mainUi2.png": 5,
    "res/languages/zh/mainUi3.png": 9,
    "res/languages/zh/mainUi4.png": 10,
    "res/languages/zh/mainUi5.png": 11,
    "res/languages/zh/mainUi6.png": 11,
    "res/languages/zh/mainUi7.png": 12,
    "res/languages/zh/matches.png": 3,
    "res/languages/zh/matches1.png": 4,
    "res/languages/zh/matches2.png": 4,
    "res/languages/zh/matches3.png": 4,
    "res/languages/zh/assImgs/img_ivtFrds.png": 3,
    "res/languages/zh/assImgs/match_share.png": 3,
    "res/languages/zh/assImgs/mtt_mdcgWin.png": 3,
    "res/languages/zh/assImgs/img_recharge.png": 3,
    "res/languages/zh/assImgs/club_block.png": 4,
    "res/languages/zh/assImgs/kf/home.png": 3,
    "res/languages/zh/assImgs/kf/dpt.png": 3,
    "res/languages/zh/assImgs/kf/gf.png": 10,
    "res/languages/zh/assImgs/deskBgs/1.jpg": 3,
    "res/languages/zh/assImgs/deskBgs/2.jpg": 3,
    "res/languages/zh/assImgs/deskBgs/3.jpg": 3,
    "res/languages/zh/assImgs/deskBgs/4.jpg": 3,
    "res/languages/zh/lunch/winBg.png": 3,
    "res/languages/zh/lunch/load.jpg": 3,
    "res/languages/zh/lunch/loadTip.png": 3,
    "res/languages/zh/lunch/login.jpg": 3,
    "res/languages/zh/lunch/loginTip.png": 3,
    "res/languages/zh/lunch/logo.png": 3,
    "res/languages/zh/lunch/sceneBg.png": 3,
    "res/languages/en/configs/lang.txt": 14,
    "res/languages/en/configs/configs.cfg": 11,
    "res/languages/en/mainUi.atlas": 10,
    "res/languages/en/matches.atlas": 6,
    "res/languages/en/mainUi2.png": 5,
    "res/languages/en/mainUi.png": 5,
    "res/languages/en/mainUi1.png": 7,
    "res/languages/en/mainUi3.png": 7,
    "res/languages/en/mainUi4.png": 8,
    "res/languages/en/mainUi5.png": 9,
    "res/languages/en/mainUi6.png": 9,
    "res/languages/en/mainUi7.png": 10,
    "res/languages/en/matches.png": 4,
    "res/languages/en/matches1.png": 4,
    "res/languages/en/matches2.png": 5,
    "res/languages/en/matches3.png": 5,
    "res/languages/en/assImgs/img_ivtFrds.png": 5,
    "res/languages/en/assImgs/match_share.png": 5,
    "res/languages/en/assImgs/mtt_mdcgWin.png": 4,
    "res/languages/en/assImgs/img_recharge.png": 5,
    "res/languages/en/assImgs/club_block.png": 6,
    "res/languages/en/assImgs/deskBgs/1.jpg": 4,
    "res/languages/en/assImgs/deskBgs/2.jpg": 4,
    "res/languages/en/assImgs/deskBgs/3.jpg": 4,
    "res/languages/en/assImgs/deskBgs/4.jpg": 4,
    "res/languages/en/assImgs/kf/dpt.png": 5,
    "res/languages/en/assImgs/kf/gf.png": 9,
    "res/languages/en/assImgs/kf/home.png": 5,
    "res/languages/en/lunch/winBg.png": 4,
    "res/languages/en/lunch/load.jpg": 5,
    "res/languages/en/lunch/loadTip.png": 6,
    "res/languages/en/lunch/login.jpg": 5,
    "res/languages/en/lunch/loginTip.png": 5,
    "res/languages/en/lunch/logo.png": 5,
    "res/languages/en/lunch/sceneBg.png": 4,
    "res/sound/20.mp3": 1,
    "res/sound/20.ogg": 1,
    "res/dragons/400.sk": 1,
    "res/dragons/401.sk": 1,
    "res/dragons/403.sk": 1,
    "res/dragons/405.sk": 1,
    "res/dragons/406.sk": 1,
    "res/dragons/407.sk": 1,
    "res/dragons/408.sk": 1,
    "res/dragons/409.sk": 1,
    "res/dragons/410.sk": 1,
    "res/dragons/411.sk": 1,
    "res/dragons/412.sk": 1,
    "res/dragons/402.sk": 1,
    "res/dragons/404.sk": 1,
    "res/dragons/400.png": 1,
    "res/dragons/401.png": 1,
    "res/dragons/403.png": 1,
    "res/dragons/405.png": 1,
    "res/dragons/406.png": 1,
    "res/dragons/407.png": 1,
    "res/dragons/408.png": 1,
    "res/dragons/409.png": 1,
    "res/dragons/410.png": 1,
    "res/dragons/411.png": 1,
    "res/dragons/412.png": 1,
    "res/dragons/402.png": 1,
    "res/dragons/404.png": 1,
    "res/iconFrames2.png": 4,
    "res/languages/zh/mainUi8.png": 8,
    "res/languages/en/mainUi8.png": 6,
    "res/iconFrames3.png": 2,
    "res/iconFrames4.png": 2,
    "res/sound/201.mp3": 2,
    "res/sound/201.ogg": 2,
    "res/sound/205.mp3": 2,
    "res/sound/205.ogg": 2,
    "res/sound/206.mp3": 2,
    "res/sound/206.ogg": 2,
    "res/sound/301.mp3": 2,
    "res/sound/301.ogg": 2,
    "res/sound/305.mp3": 2,
    "res/sound/305.ogg": 2,
    "res/sound/306.mp3": 2,
    "res/sound/306.ogg": 2,
    "res/sound/202.mp3": 1,
    "res/sound/202.ogg": 1,
    "res/sound/203.mp3": 1,
    "res/sound/203.ogg": 1,
    "res/sound/204.mp3": 2,
    "res/sound/204.ogg": 2,
    "res/sound/302.mp3": 1,
    "res/sound/302.ogg": 1,
    "res/sound/303.mp3": 1,
    "res/sound/303.ogg": 1,
    "res/sound/304.mp3": 2,
    "res/sound/304.ogg": 2,
    "res/languages/zh/assImgs/mrsc.png": 2,
    "res/languages/en/assImgs/mrsc.png": 2
};
mLoginVo = {
    host: "login.dpzx.com",
    hosts: "login.dpzx.com",
    port: 7e3,
    ports: 7001,
    plat: 1,
    from: "",
    ResCdn: "",
    IconCdn: "dpzx-user.dpzx.com/",
    ActCdn: "dpzx-user.dpzx.com/",
    ShopCdn: "dpzx-user.dpzx.com/",
    SerStatuPath: "dpzx-user.oss-accelerate.aliyuncs.com/",
    version: verCur
};
mLocation = window.location;
protocol = mLocation.protocol;
protocol != "https:" && (protocol = "http:");
mLoginVo.IconCdn = protocol + "//" + mLoginVo.IconCdn;
mLoginVo.ActCdn = protocol + "//" + mLoginVo.ActCdn;
mLoginVo.ShopCdn = protocol + "//" + mLoginVo.ShopCdn;
mLoginVo.SerStatuPath = protocol + "//" + mLoginVo.SerStatuPath;
mResCdn = mLocation.pathname;
mResCdn = mResCdn.substr(0, mResCdn.lastIndexOf("/") + 1);
mResCdn = protocol + "//" + mLocation.host + mResCdn;
mLoginVo.ResCdn = mResCdn;
tmpHost = getQuery("server");
tmpHost && (mLoginVo.host = tmpHost);
tmpPort = getQuery("port");
tmpPort && (mLoginVo.port = tmpPort);
tmpWss = getQuery("wss");
tmpWss && (mLoginVo.hosts = tmpWss);
tmpPorts = getQuery("ports");
tmpPorts && (mLoginVo.ports = tmpPorts);
isOther = tmpHost || tmpPort || tmpWss || tmpPorts;
HmBridge = function() {
    function n() {
        this.mDic = {};
        this.conch = window.conch;
        this.conch && this.conch.setGameJsOnMessage( (n, t) => {
            var i = this.mDic[n];
            i && i.call(null, t)
        }
        )
    }
    var t = n.prototype;
    return t.callWithBack = function(n, t) {
        this.mDic[t] = n
    }
    ,
    t.call = function(n, t) {
        this.conch && this.conch.postMessage(n, t)
    }
    ,
    n
}();
showMessage("DEPUZHIXING");
mBridge = null;
isConch && (uat = window.navigator.userAgent,
mBridge = uat.match(/\(.*? (Mac OS X.*?)/) ? PlatformClass.createClass("JSBridge") : uat.match(/OpenHarmony/) ? new HmBridge : PlatformClass.createClass("com.dpzx.pro.JSBridge"));
window.isMuted = 0;
window.CT_VER = 1;
mBridge ? (mBridge.callWithBack(StartMainGame, "initDev"),
_did = setTimeout(StartMainGame, 800)) : StartMainGame(null)
