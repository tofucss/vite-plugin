import config from './tenoxui.config.js'
import { init } from 'tofui'

const { ui } = init(config)

console.log(ui.render('radius-4 [i,h]-3 m-100'))
