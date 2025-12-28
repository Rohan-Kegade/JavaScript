// Using IIFE

const Database = (function () {
  let instance;

  function createInstance() {
    console.log("creating a instance")
    const connection = { id: 123, status: "connected" };
    return connection;
  }

  return {
    getInstance() {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    },
  };
})();

const db1 = Database.getInstance();
const db2 = Database.getInstance();

console.log(db1 === db2);

// here, IIFE Database returns a function getInstance, which when called return same instance every time we call.