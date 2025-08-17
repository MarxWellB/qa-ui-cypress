const {defineConfig} = require('cypress');

module.exports=defineConfig({
    e2e:{
        baseUrl: 'https://saucedemo.com',
        supportFile:false,
        video: true,
        setupNodeEvents(on, config){
            //definir eventos
        }
    }
});