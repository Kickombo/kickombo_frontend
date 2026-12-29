import app from './app.json'
import auth from './auth.json'
import badges from './badges.json'
import common from './common.json'
import composer from './composer.json'
import errors from './errors.json'
import feed from './feed.json'
import home from './home.json'
import kick from './kick.json'
import match from './match.json'
import metadata from './metadata.json'
import board from './board.json'
import notifications from './notifications.json'
import safety from './safety.json'
import prediction from './prediction.json'
import profile from './profile.json'
import shell from './shell.json'
import thread from './thread.json'

// The source catalogue: every other locale must provide the same keys
const en = { common, metadata, home, auth, badges, errors, shell, feed, kick, composer, thread, match, prediction, profile, board, notifications, safety, app }

export default en
