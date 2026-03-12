module.exports = {
  hooks: {
    readPackage(pkg) {
      // Remove strict peer dependencies for deployment
      delete pkg.peerDependencies;
      return pkg;
    },
  },
};
