import config from './tofui.config.js'
import { init } from 'tofui'

const { ui } = init(config)

console.log(ui.render('radius-4 [i,h]-3 m-100'))
