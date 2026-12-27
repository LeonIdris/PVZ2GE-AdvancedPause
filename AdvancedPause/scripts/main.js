export function setup(ctx) {
  const engine = ctx.unsafe.engine ?? ctx.engine
  const load = name => engine.getSystemModule('chunks:///_virtual/' + name + '.ts')
  let owner, held, live = true
  function release(ui) {
    if (!ui || owner !== ui) return
    owner = undefined
    if (load('UI')?.superSlowed) ui.changeSuperSlow()
  }
  ctx.events.onDispose(() => {
    live = false
    release(owner)
    held = undefined
  })
  function hook(methodName, before) {
    ctx.unsafe.hooks.wrapMethod({
      className: 'UIInGame', methodName,
      handler({thisArg, args, callNext}) {
        if (live && before(thisArg, args[0]) === true) return
        return callNext()
      }
    })
  }
  hook('onDestroy', ui => {
    if (held === ui) held = undefined
    release(ui)
  })
  hook('onKeyUp', (ui, event) => {
    if (event?.keyCode === 32 && held === ui) held = undefined
  })
  hook('onKeyDown', (ui, event) => {
    if (event?.keyCode !== 32) return
    const level = load('levelController')?.LevelPlay
    const board = level?.component
    if (!board || ui.sandBoxSettingWindow || board.carddeck_displayer_isActive?.() ||
        (board.levelObjectiveShower?.node?.active && !board.levelObjectiveShower.faded)) return
    if (held === ui || event.repeat) return true
    held = ui
    if (ui.paused || !ui.sceneEnabled || (!ui.gameStarted && !level.sandBoxModeOn) || ui.exitNextTick ||
        ui.restartNextTick || ui._exitDealt || level.component?.gameLost) return
    if (level.sandBoxModeOn) { ui.changeSuperSlow(); return true }
    if (owner === ui) release(ui)
    else if (load('UI')?.superSlowed === false && typeof ui.changeSuperSlow === 'function') {
      ui.changeSuperSlow()
      owner = ui
    }
    return true
  })
}
