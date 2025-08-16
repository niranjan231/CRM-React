// macUtil.js
const macaddress = require("macaddress");

const getMacAddress = async () => {
  return new Promise((resolve, reject) => {
    macaddress.all((err, all) => {
      if (err) {
        reject(err);
      } else {
        const firstInterface = Object.keys(all)[0];
        const mac = all[firstInterface]?.mac;
        resolve(mac);
      }
    });
  });
};

module.exports = { getMacAddress };
