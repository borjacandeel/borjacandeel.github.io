/* Liquid Glass pointer — Borja Candel
   A drop of glass replaces the cursor: it slides on springs, stretches with speed
   and morphs into the shape of whatever you can press (like the iPadOS pointer).
   Also: refraction filters, glass drops on tap and optional magnetic buttons.
   Options on the <script> tag: data-magnetic=".btn, ..." (selectors that lean toward the pointer). */
(function () {
  'use strict';
  var d = document, html = d.documentElement, me = d.currentScript;
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clearGlass = matchMedia('(prefers-reduced-transparency: reduce)').matches;

  /* ---- refraction filters (shared ids with the portfolio) ---- */
  if (!d.getElementById('lg-circle')) {
    var defs = d.createElement('div');
    defs.innerHTML = '<svg class="lg-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><filter id="lg-pill" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="data:image/png;base64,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" result="m" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="lg-circle" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAIAAABt+uBvAAAQKklEQVR42t1dS49dxRH+us+5PwCyNyvDCqKYhb0wEcJkQ2wMlrFlJCwj2Ug8BREBCQRCIJB4SCCeEiARgQTiIR4BZZPHIsoiWQQlipQoyirZZ0V4+HZ3VRb9qurTdzwzHs/cy1Hr+JgZfGe++9VX1dVVdc1jjz2GHbouegSBEBgBIEZgEBAAAoIBGQQgGASLi5/YqZ8R43a+2K6HEAICZVy+AjOYAQYD4PqdxqS7MbAG//1ZQipYhAGXPPX9Amj3AwgBPiD8D4FAeUV0EkYaIBiYDFDEiC3YAhaw+Pe98APCgEufWWWALr8f3iME+IhLqNAkdCRGSHeDDI0AyNiEEWxCahgAi3/ejTDAj7jiuZUCaM+98B7+awSPEHGR9wgNVftCj0GJRxIjC0QqDek+WGAAj/jrXfAjrnxh6QHaezech/8aPiR0kuiEZFxcSMQgnliZwEfaV+KVBUeY4hrSnQdgBAb8+Xa4EfteWkqA9t8J5+C/QfAJGh8yQMW4QkufSqIegyJAmJAIQ9ajoS4ewCN4xB9vg5vhqleWBqBrbofzcN/A+7wENCGAgtJm4lahI30KiQzABiabGAqPbOIRJIkyOul5BEaww+/PwI048NpOA3TgNNy3AhqvjCuKTlhTnpEVujExGDAqQMhS3QDEVgA0pjvn9ZvTuPbNHQLoujOYO7hv4TI0CReviNOik0WahP9aw8TiszUgA2vTvSVRdGpDEuxiaxGpX5/CfIafvrG9AB08hfm38K6io4zLZ2FegE5jX02UKGPF7PYTiRZiFAV7BHwlUaKSB3l8fgqHfrFdAB26BfPv4DQ61Wf56rlIhD/M6t7Ic8KHa5TIkkcxVjQgC5vvjS+DBTwQGeQFQCPYg2f45S24/p0LD9DhEwkd7+FdJU5Hm6kT+5B2XpI+LMyLBYk400faGhfBHjSPgnjwCSCagQMo4NMTuOG9CwnQjccwP5vQcRkdqTsKnTAxLlbxYUFH0QeKRB2MLNgIQwsZnaBdfgCP4JDXDBRAM3x8DEc+uDAAHT2Ks2crLsWyutyJd160scgAFe/eNTHp75sVYYrcMRYmKIw4k4jHzNz4hgXQDB8exU0fbTVAx25M6DivMcq643PQTKHuvJLiLHDtFaMFIl0xEi6/RNXIJEpIUb4H4dEICMm+ONQ37P0bcfyTrQPoxGGcncM5ITo9pz6NelirMriT32Be+LqKQdqjMVXNTlF1BogtmDDEVx/AI4gwZh4lghPePYybP9sKgG45hO/mre4UVfaCOyGoXbuijzSrRehMN6sZo0qoxtAIbEEMS1mqOd8pL64ULqH8jBAIbx/Cyc/PD6BTBys6je6onUQ35CnQ0GLiLKLPJHnWpVLEwhLIwubEAEc2DWDGwPV9ohEjp9RloITRWwdx6xdrIWDX+NqZ6+DncHN4BzeHj8vBOwQP7xDi8iAPCvnBJ3OrHoTABBCYAcp/5fT2nnsRwDAEQwDBMEDpryakZePysB6DT8+Dx+AwOIwOg8foMDqMc4xzzOYYHWZzjHO8ft1mGeTmcL4Nlxun3t9PdHVHqHLHptZ3Gc4un4UeGTCDGNZkEmVDY5tJxMm4RkJgEGMWecTwtCkGnT4A5yplojwHqdCNPGeRZgJl1rDgSzQ0RY31X+L/MgwjOFWWDTAES5lNATZgiMtj8Bg9xvLgKqFmDm8c2CBAt18Dr9FJNiWgoVCtqUDDQUQ906TPOkBpIp5FYBm5IkYMG42ugclnpHxGSlpcNDqHV6/ZiIn5qSrLYEe7rbA40YMFG9EN2NQii+Ts4zhvayntRdJXbUUzJbwHEJJOj0DgmDvKi9fNoDv3C7NynaiHRK5Hhcu00GdtydXhFMNAEIrS3RIs1YfIoMqjUC2u8sjh5f3rY1AT7LRbLVKbCRIZDLVNXzMCPE+YFOyc9yVRtilt9w3BZrcwMBgYoktkDMDAGBgDMHKiz8iY8ToYdPfeiRJrnyVFp0OfC4zOIjYZTvdCpSmJWuWWqpT1+8W952KQd5k4WXG6uiMTzIk+24gOJomRGgFwetsJMAQbNx95w18C7JKh9TFPywuVSDHo3j1alacnE+faZ20nOlMVLzwqqmS1KiUqUSXRWO6ZR8/vWcwg79vMDhVJbrjD1WftCHfWz6O4X4veI/KobPgnR0eJSn0G3X95deet9FB7pk7UHvvxDqHT5ZGBCpRsplLh0UCKR1WMAgaPZy/vMchPwhxqtqAiZt/aYGfLeQSGMWDOASfDZCoVvJqMdj1YY6VEFaCwICsYpvSRrIFOmy4HRjKArAAhJUaao5B0ZwVTa2IP7EbwVXGm+88mVp7a15JcRsYB2sqSiQlDqxYXMFAKJm3A4PH0bs2gdl/ePc/qreW/DOv9XWQTp0iyf8LGlUQZIJ/taEKcxJdpPQaS21o2lKShgVOmrcBkGTaHSEZYXFqczY2FiT20S7vziU01uCyV7qzL6FgzSLg223Nt0dCe3JUZJHeepHO3NZvLHc/Fy4pRQyLl0cqZCMHYRKXII1NIxNXKRmCysdK4UO8ofWejns3IkDa0BFM0tIJU1CZbLa4FqBhUtwKsQLMSpmWmP2YXJoaNSBlY5HsmUQKopAHb0gvqQcMrRh9JopRmkzBRql0rzxYwJoUFAMZHLsJXQYQ21HPn0DCJNPFqiLSQpAqNEVQiUS0KWJMwevwijBT6AU67yZLn6Cviv9r8EQMm59WmGKEDlmWMHHpM0Wfn0qxWSZsnHC8YVXOTYbcgUXkeEbQFCcqUYKdfJbeiV2FQzoqYRr8FQADGdMg5OSzv1F3w9wEfIzBK59qcd3CsT7cBY6KJQUV93NTsTKDh1YVG5x4h0DFl98+iFwIYQef4vXnFcVlrx88LflXxTSNCD+FNvzVLqDibu6gARF0K6kez7DhsDjReg0H5eTRB6DZyoxanB2WoZnEUv1K4KGgmeZvGm4+GRIwpyrfTnyqLmb+66vSRXhsip96U/TM4alAnQEKFw0DU4/DqW1o39J0EySWrk02st5TgGx2qT0OvJYSC+/+FJ5RZY6c12gBjVWNfuzcxNWqQoTqvGm9Y10a2W6teDoMI9omLa21WU7NVTwUgHuT2b1Wg0c+djaeuhyt1co9ejBGACTmTVmTITnIlWZiKufFKiVFjVhWdSf5LFjCnhJkNOYdmRVbNwNpJ/s2Ivcxyy1An69BAU+yIJ9nUvARApd+RMy4iod0KU46VVoVEvAiaJgEvKw8IFDJAQxCJWCvaQq1K/Te1lcWv8fKRqOYkoHJbkjXNwYTqyM5NC4ip+6cuqaVX5XgorXx4pARbHDatSmTIaEk0talQmjkCKODhSzKDAAwew5DOFdM9L2PzQa1N5//F0Epl4FKRqKEPpriIkz51jJyP3UOmjwAo1AqH6Ym1QTqonR4tLb8MdcM/dT4q0JGVLfFK1R3PXJpbHIIodZhUQdRKpKaUe2mSaa36SER6fqrITRDGFTwevFQzKJJIFshYVsVFQVscS6+fi3F23NAkOlPdaWwqaNEpbdpxlasCNHqMrOqIZMdsjIwid5hAIkSKbVwscdkJjJo2mY7n0kVy1EUnVocLgGqN4nNX1CK9tHIJX+PazNS1ZXnaqcS1RGe6ySLWAY7gTm1lFx0XP7+ix6BIogEtiWRLMeXGx1I3yjYVkwKpvJS3nUcNOkBPd1hYVlDuXMEU4L36x1Wd9AtXip4hUUZceGSFctcGG66lydh2HnXRgTArbhxWUNyp5eC5v+C+K9W/31bajy61L8R6z1iIXjrSSXQJxs5QWDClkpHt59Ha3OFJHBi0GCd0MnHiaq62V+Olfap3oRUjuXQzhEyPdHjEWw/NInTUxkoSp2tTukvwnn3tC3W6fWYOjlO58Ah43R5DnDoehvJTWnB0/wTKjbas529UczNb6q0ahwU14qEvyaTGjHjBHec7L9fpF3vlKtVFVdmUm61K+1WfRFKVpjJ0Hmzq1NU27pwW0qd2Z+cGr4SL6Iy766rOi/Y7DosSjaUlhhFyux7lBj6GHtFmAYBKFWATQC5qHjQbTOuIf0Hl20nHOCxmNgrudHUn9g12r37P6msHajPnKNqqpSqVdtAiSbFPuzTYqKTtGj2rutP33HXY02+TrUdBT+rIjbVKcXILblpzeIc7DmwEIABvXouZxmj0E/3uKXdpQJYL2fTOv+s5IoJpInkKjRZjNY1FoOMczly78JXX6pufzeEJPg5yyDMLpsXTQx4IwUP6HcjAMtiCDVjs/ZPFbUKnZVFO96yGtFPXraNKerJllWEbzq/1ysPVV1+96GtfXoo9/8ijD5oCe9RBHNVBCWqYniTXmu4NlWMJuemosj6HINH7J7kTQhqP4Bycw9zBecwd5g6nD24WIAB/uQw/+ju4CLMus++M/pFwtKctuqJLwsQLnJ2Yh1IHo1Cdb5F8VmjjHdmdHYQMO5/G+ziH+Rxzh1PXn+PdOff0l3eux4lP0yiQmr4dqxbUNlAW81dsGjgSt/4yyVbmAaVBSuvxYpo4a+wkZKwc9+V+Eux4l+zr5A3npu+65ge9dwOOfYwZTUZLjXVGT3pLyxyfIY0+IpumRUVJ0nn/XjzZxDiLdEdAk3akcjhP0N3s2p1HdG4+si77Xu8Eqg+O4OiHop03z3dJk+ZIpNqojjviTKUyM0qRyNQRSipWEpY73X82h3zUTE7SvchyfoS0r+M3rdc9bGCG2Uc34cb30xiwOqyDEkxqXugABJgBlLNtbEUAKc1Nj+Jq91ZS7Bpo1tyjh1CnIky5c9PxDfjPjU3B++Q4Dr+bMIqj5eqwuVEDNIj5dLbO9iNNIonRwuMaTR9qnHoQ6tNL7kiP7j2O3LyxAGPDcxQ/uxmH3gblwXtlKGjNiYxNM2gmkRgTqTAqQ7jygyxFbqSnGVipuEMqZ+r1iNA4gO2GkxuOwDYzifPzkzj4VhpvKaemJhLFHJLVSUmb1JrEIESUMHJCIlnpNU3xTI9AO9t0KT0OzuP6WzezQ97kLNcvbsV1r4MyRmV2ah340Mv7F4xgxbg25KNHMyk0mBSp9NGRObCeU/cOh27bZAph89OAf3UbABx4QzNorPPBeRFGxdaEVC9y8012uTkLlf3901RGDJ1/cua80k/nO0/6t2dwzasVHRQeZYB4aA6PQAbG1gG/jRItUp9uCrXJEE6l59o7zjc/twUTyX93BwDsfxk8qzPBW69fjkeMgEnMQZa+jDGpqtSJnjLiPHTRCfAOP75ra3K7WzbT/g93AcDeF1tDq6P5RUxUqiLLGLu+iU0Z1FMfr41r3z1bmfze4k9F+NM9ALDn+UyiictnOQraJB4Z0wkUpQDVPSBrYSaVxLjyvq0/OLkgn6vx5X0AcPmzCaDyMRjl01XY5upH7cvaBFBvY9EJnT1++PMLdbJ0AT+Z5W/5h979tIBJfLqKKsvOpRCEnoPnXj1GwGUPXvCDye34bJ9/5V9j15N5l5/397JovR8H6bKVaFOXPLx9p/7b+ulQ/9G/2EWPJ4xQxvyiTa1GdH7wKHbq+j8Me71iF2b/YQAAAABJRU5ErkJggg==" result="m" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" scale="22" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';
    d.body.insertBefore(defs.firstChild, d.body.firstChild);
  }
  var brands = ((navigator.userAgentData && navigator.userAgentData.brands) || []).map(function (b) { return b.brand; }).join(' ');
  if (fine && /Chrom|Edge|Opera/.test(brands) && !clearGlass) html.classList.add('lg-refract');

  /* ---- styles ---- */
  var css = ''
    + 'html.bubble-on,html.bubble-on *{cursor:none!important}'
    + '.bubble{position:fixed;left:0;top:0;z-index:2147483000;width:22px;height:22px;border-radius:11px;pointer-events:none;contain:layout style;will-change:transform,width,height;opacity:0;transition:opacity .25s ease,background-color .3s ease,box-shadow .3s ease;'
    + 'background:rgba(255,255,255,.12);-webkit-backdrop-filter:blur(1.5px) saturate(190%) brightness(1.1);backdrop-filter:blur(1.5px) saturate(190%) brightness(1.1);'
    + 'box-shadow:inset 0 0 0 1px rgba(255,255,255,.85),inset 0 0 0 1.6px rgba(0,0,0,.12),inset 0 5px 8px rgba(255,255,255,.5),inset 0 -4px 7px rgba(0,0,0,.07),0 3px 12px rgba(0,0,0,.18)}'
    + '.bubble::after{content:"";position:absolute;left:20%;top:10%;width:44%;height:28%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.9),rgba(255,255,255,0));opacity:.85;transition:opacity .3s}'
    + '.bubble.show{opacity:1}'
    + '.bubble.morph{background:rgba(127,127,127,.10);-webkit-backdrop-filter:saturate(170%) brightness(1.06);backdrop-filter:saturate(170%) brightness(1.06);box-shadow:inset 0 0 0 1px rgba(255,255,255,.65),inset 0 0 0 1.4px rgba(0,0,0,.06),inset 0 8px 16px rgba(255,255,255,.22),0 6px 22px rgba(0,0,0,.14)}'
    + '.bubble.morph::after{opacity:.3}'
    + '.bubble.beam{background:var(--accent,#0a84ff);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}.bubble.beam::after{opacity:0}'
    + '.lg-refract .bubble{backdrop-filter:url(#lg-circle) blur(1px) saturate(190%) brightness(1.1)}'
    + '.lg-refract .bubble.morph{backdrop-filter:url(#lg-pill) saturate(170%) brightness(1.06)}'
    + '.lg-refract .bubble.beam{backdrop-filter:none}'
    + '.lg-refract .bubble.morph.flat,.bubble.morph.flat{-webkit-backdrop-filter:saturate(160%) brightness(1.08);backdrop-filter:saturate(160%) brightness(1.08)}.bubble.morph.flat::after{opacity:0}'
    /* dark: a clear ring of light instead of a grey marble */
    + ':root[data-theme="dark"] .bubble{background:rgba(255,255,255,.07);-webkit-backdrop-filter:blur(1px) saturate(200%) brightness(1.5);box-shadow:inset 0 0 0 1px rgba(255,255,255,.7),inset 0 4px 7px rgba(255,255,255,.28),inset 0 -3px 6px rgba(255,255,255,.12),0 0 14px rgba(255,255,255,.10),0 3px 10px rgba(0,0,0,.4)}'
    + ':root[data-theme="dark"] .bubble.morph{background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.42),inset 0 8px 16px rgba(255,255,255,.12),0 6px 22px rgba(0,0,0,.4)}'
    + '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .bubble{background:rgba(255,255,255,.07);-webkit-backdrop-filter:blur(1px) saturate(200%) brightness(1.5);box-shadow:inset 0 0 0 1px rgba(255,255,255,.7),inset 0 4px 7px rgba(255,255,255,.28),inset 0 -3px 6px rgba(255,255,255,.12),0 0 14px rgba(255,255,255,.10),0 3px 10px rgba(0,0,0,.4)}'
    + ':root:not([data-theme="light"]) .bubble.morph{background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.42),inset 0 8px 16px rgba(255,255,255,.12),0 6px 22px rgba(0,0,0,.4)}}'
    + '.lg-refract:root[data-theme="dark"] .bubble:not(.morph):not(.beam){backdrop-filter:url(#lg-circle) blur(1px) saturate(200%) brightness(1.5)}'
    + '@media (prefers-color-scheme:dark){.lg-refract:root:not([data-theme="light"]) .bubble:not(.morph):not(.beam){backdrop-filter:url(#lg-circle) blur(1px) saturate(200%) brightness(1.5)}}'
    + '.present.idle .bubble{opacity:0}'
    + '.tap-drop{position:fixed;z-index:2147482990;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;pointer-events:none;-webkit-backdrop-filter:blur(2px) saturate(190%) brightness(1.1);backdrop-filter:blur(2px) saturate(190%) brightness(1.1);box-shadow:inset 0 0 0 1.2px rgba(255,255,255,.8),inset 0 8px 14px rgba(255,255,255,.35),0 6px 18px rgba(0,0,0,.12);animation:tapdrop .7s cubic-bezier(.2,.9,.3,1.2) forwards}'
    + '.lg-refract .tap-drop{backdrop-filter:url(#lg-circle) blur(1px) saturate(190%) brightness(1.1)}'
    + '@keyframes tapdrop{from{opacity:1;transform:scale(.3)}60%{opacity:.9}to{opacity:0;transform:scale(1.25)}}'
    + '.lq-mag{transition:translate .5s cubic-bezier(.2,.9,.3,1.15)}.lq-mag.lq-pull{transition:translate .12s ease-out}'
    + '@media (prefers-reduced-transparency:reduce){.bubble,.bubble.morph{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(10,132,255,.25)}}';
  if (!d.getElementById('liquid-css')) { var st = d.createElement('style'); st.id = 'liquid-css'; st.textContent = css; d.head.appendChild(st); }

  if (reduce) return;

  /* ---- tap: a drop of glass where you press ---- */
  var TAP = 'a[href], button, [role="button"], .chip, summary';
  d.addEventListener('pointerdown', function (e) {
    var t = e.target.closest && e.target.closest(TAP); if (!t) return;
    var r = t.getBoundingClientRect(); if (r.width > 420 || r.height > 120) return;
    var s = d.createElement('span'); s.className = 'tap-drop'; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
    d.body.appendChild(s); setTimeout(function () { s.remove(); }, 750);
  }, { passive: true });

  if (!fine) return;

  /* ---- magnetic buttons (opt-in) ---- */
  var magSel = me && me.getAttribute('data-magnetic');
  if (magSel) d.querySelectorAll(magSel).forEach(function (b) {
    b.classList.add('lq-mag');
    b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.classList.add('lq-pull'); b.style.translate = (((e.clientX - r.left) / r.width - .5) * 8).toFixed(1) + 'px ' + (((e.clientY - r.top) / r.height - .5) * 6).toFixed(1) + 'px'; }, { passive: true });
    b.addEventListener('pointerleave', function () { b.classList.remove('lq-pull'); b.style.translate = ''; });
  });

  /* ---- the bubble ---- */
  var b = d.createElement('div'); b.className = 'bubble'; b.setAttribute('aria-hidden', 'true');
  d.body.appendChild(b); html.classList.add('bubble-on');
  var HIT = 'a[href], button, [role="button"], summary, label[for], select, .chip, .badge, [data-copy]';
  var TXT = 'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"]';
  var S = { x: -100, y: -100, vx: 0, vy: 0, w: 22, h: 22, vw: 0, vh: 0, r: 11, vr: 0 };
  var mx = -100, my = -100, target = null, clipEl = null, rad = 12, raf = 0, last = 0, down = false, shown = false, mode = 'dot', scrolled = false;

  function pick(el) {
    if (!el || !el.closest) return null;
    var t = el.closest(TXT); if (t) return { el: t, kind: 'beam' };
    var h = el.closest(HIT); if (!h) return null;
    var r = h.getBoundingClientRect();
    return (r.width > 0 && r.width <= 380 && r.height <= 96) ? { el: h, kind: 'morph' } : null;
  }
  function clipper(el) { /* nearest ancestor that clips, so the drop never spills out of a bar */
    for (var p = el.parentElement; p && p !== d.body; p = p.parentElement) {
      var o = getComputedStyle(p); if (o.overflowX !== 'visible' || o.overflowY !== 'visible') return p;
    }
    return null;
  }
  function setTarget(p) {
    var el = p && p.el, kind = p ? p.kind : 'dot';
    if (el === target && kind === mode) return;
    target = el; mode = kind;
    if (kind === 'morph') { clipEl = clipper(el); var v = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0; rad = v ? v + 4 : 12; }
    b.classList.toggle('morph', kind === 'morph'); b.classList.toggle('beam', kind === 'beam');
    b.classList.toggle('flat', kind === 'morph' && !!clipEl);         /* inside a glass bar: highlight only, no lens */
  }
  function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }
  function spring(v, x, to, k, c, dt) { v += (-k * (x - to) - c * v) * dt; return [x + v * dt, v]; }
  function step(now) {
    var dt = Math.min(.032, (now - last) / 1000 || .016); last = now;
    if (scrolled) { scrolled = false; setTarget(pick(d.elementFromPoint(mx, my))); }
    var tx = mx, ty = my, tw = 22, th = 22, tr = 11, ps = 1500, pd = 62;
    if (down) { tw = th = 16; tr = 8; }
    if (mode === 'morph' && target && target.isConnected) {
      var R = target.getBoundingClientRect(), L = R.left, T = R.top, Rr = R.right, B = R.bottom;
      if (clipEl) { var C = clipEl.getBoundingClientRect(); L = Math.max(L, C.left + 2); T = Math.max(T, C.top + 2); Rr = Math.min(Rr, C.right - 2); B = Math.min(B, C.bottom - 2); }
      var pad = clipEl ? 3 : 5, w = Math.max(8, Rr - L), h = Math.max(8, B - T), cx = L + w / 2, cy = T + h / 2;
      tw = w + pad * 2; th = h + pad * 2; tr = Math.min(rad, Math.min(tw, th) / 2);
      tx = cx + (mx - cx) * .10; ty = cy + (my - cy) * .14;             /* leans toward the pointer */
      ps = 520; pd = 34;
      if (down) { tw *= .96; th *= .94; }
    } else if (mode === 'beam') { tw = 3; th = 24; tr = 1.5; ps = 2400; pd = 98; }
    o = spring(S.vx, S.x, tx, ps, pd, dt); S.x = o[0]; S.vx = o[1];
    o = spring(S.vy, S.y, ty, ps, pd, dt); S.y = o[0]; S.vy = o[1];
    o = spring(S.vw, S.w, tw, 460, 27, dt); S.w = o[0]; S.vw = o[1];
    o = spring(S.vh, S.h, th, 460, 27, dt); S.h = o[0]; S.vh = o[1];
    o = spring(S.vr, S.r, tr, 460, 30, dt); S.r = o[0]; S.vr = o[1];
    var sp = Math.hypot(S.vx, S.vy), stt = mode === 'dot' ? Math.min(sp / 2600, .42) : 0, ang = Math.atan2(S.vy, S.vx) * 180 / Math.PI;
    b.style.width = S.w.toFixed(2) + 'px'; b.style.height = S.h.toFixed(2) + 'px'; b.style.borderRadius = Math.max(0, S.r).toFixed(2) + 'px';
    b.style.transform = 'translate3d(' + (S.x - S.w / 2).toFixed(2) + 'px,' + (S.y - S.h / 2).toFixed(2) + 'px,0)'
      + (stt > .01 ? ' rotate(' + ang.toFixed(1) + 'deg) scale(' + (1 + stt).toFixed(3) + ',' + (1 - stt * .55).toFixed(3) + ') rotate(' + (-ang).toFixed(1) + 'deg)' : '');
    var rest = Math.abs(S.x - tx) + Math.abs(S.y - ty) + Math.abs(S.w - tw) + Math.abs(S.h - th) + Math.abs(S.r - tr) < .3 && sp + Math.abs(S.vw) + Math.abs(S.vh) < 2;
    raf = rest ? 0 : requestAnimationFrame(step);
  }
  var o;
  function hide() { shown = false; b.classList.remove('show'); }
  d.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    mx = e.clientX; my = e.clientY;
    if (!shown) { shown = true; if (S.x < 0) { S.x = mx; S.y = my; } b.classList.add('show'); }
    setTarget(pick(e.target)); kick();
  }, { passive: true });
  d.addEventListener('pointerdown', function () { down = true; kick(); }, { passive: true });
  d.addEventListener('pointerup', function () { down = false; kick(); }, { passive: true });
  d.addEventListener('mouseout', function (e) { if (!e.relatedTarget || e.relatedTarget.tagName === 'IFRAME') hide(); }, { passive: true });
  window.addEventListener('blur', hide);
  window.addEventListener('scroll', function () { if (shown) { scrolled = true; kick(); } }, { passive: true });
})();
