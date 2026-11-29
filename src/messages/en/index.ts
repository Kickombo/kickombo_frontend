import auth from './auth.json'
import badges from './badges.json'
import common from './common.json'
import composer from './composer.json'
import dashboard from './dashboard.json'
import errors from './errors.json'
import feed from './feed.json'
import home from './home.json'
import kick from './kick.json'
import metadata from './metadata.json'
import shell from './shell.json'
import thread from './thread.json'

// The source catalogue: every other locale must provide the same keys
const en = { common, metadata, home, auth, badges, dashboard, errors, shell, feed, kick, composer, thread }

export default en
