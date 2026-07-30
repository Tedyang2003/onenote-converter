const fs = require('fs');
const path = require('path');

const ROOT_PKG_PATH = path.join(__dirname, '..', 'package.json');
const PKG_PATH = path.join(__dirname, '..', 'renderer', 'pkg', 'package.json');

const FIELDS_FROM_ROOT = [
	'name',
	'version',
	'collaborators',
	'description',
	'repository',
	'files',
	'keywords',
	'publishConfig',
];

const rootPkg = JSON.parse(fs.readFileSync(ROOT_PKG_PATH, 'utf8'));
const pkg = JSON.parse(fs.readFileSync(PKG_PATH, 'utf8'));

for (const field of FIELDS_FROM_ROOT) {
	pkg[field] = rootPkg[field];
}

fs.writeFileSync(PKG_PATH, `${JSON.stringify(pkg, null, 2)}\n`);
console.log(`Patched ${PKG_PATH} from root package.json`);
