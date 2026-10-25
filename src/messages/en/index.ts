import auth from './auth.json'
import common from './common.json'
import dashboard from './dashboard.json'
import errors from './errors.json'
import home from './home.json'
import metadata from './metadata.json'

// The source catalogue: every other locale must provide the same keys
const en = { common, metadata, home, auth, dashboard, errors }

export default en
