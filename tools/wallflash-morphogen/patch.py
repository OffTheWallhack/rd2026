import sys
src, morph, out = sys.argv[1:4]
js = open(src).read()
mod = open(morph).read()

def rep(old, new):
    global js
    n = js.count(old)
    assert n == 1, (old, n)
    js = js.replace(old, new)

# 1) effects list: Morphogen effects first
rep("Kn=[{id:`bars`", "Kn=[...__MORPH_EFFECTS,{id:`bars`")
# 2) run simulation before the effect draws
rep("let a=this.compileEffect(e.effect);",
    "let a=this.compileEffect(e.effect);e.effect.rd&&__MORPHO.step(this,e);")
# 3) give the effect shader the growth texture
rep("o.i(`u_wave`,2),o.i(`u_content`,3);for(let t of e.effect.params)",
    "o.i(`u_wave`,2),o.i(`u_content`,3),e.effect.rd&&__MORPHO.tex()&&(t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,__MORPHO.tex()),o.i(`u_rd`,6));for(let t of e.effect.params)")
# 4) pass drop phase + reactivity to the renderer
rep("freeze:s.freeze", "freeze:s.freeze,drop:s.dropPhase,react:o.reactivity")
# 5) logo becomes the growth, no flat copy on top
rep("v.contentMix=x.usesContent?", "v.contentMix=x.rd?0:x.usesContent?")
# 6) new chip group at the top
rep("[[`visualizer`,`Visualizers`]", "[[`morph`,`Morphogen · logo grows`],[`visualizer`,`Visualizers`]")
# 7) action buttons under its settings
rep("t.params.length===0&&Y(`p`,{class:`muted`,children:`This effect has no extra settings.`})",
    "t.params.length===0&&Y(`p`,{class:`muted`,children:`This effect has no extra settings.`}),t.rd&&Y(`div`,{class:`chips`,children:__MORPHO.buttons(Y)}),t.rd&&Y(`p`,{class:`muted`,children:`Draw with your finger or mouse on the preview. Grows from your logo, reacts to the mic, regrows on DROP.`})")
# 8) scenes for Auto VJ
rep("var Yn=[", "var Yn=[{id:`morph`,name:`Morphogen`,state:{effectId:`morph-chrome`,paletteIndex:13,intensity:.7,speed:1,feedback:0}},{id:`morphpsy`,name:`Morph Psy`,state:{effectId:`morph-psy`,paletteIndex:5,intensity:.8,speed:1,feedback:.1}},{id:`morphpaper`,name:`Morph Paper`,state:{effectId:`morph-paper`,paletteIndex:9,intensity:.7,speed:1,feedback:0}},")

# 9) fresh defaults when switching effect (old params used to leak into the new effect)
rep("(t.params={...Xn(e.effectId),...t.params??{}})", "(t.params={...Xn(e.effectId)})")
open(out, "w").write(mod + "\n" + js)
print("ok", len(js))
