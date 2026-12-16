import playwright from "@corejslib/playwright";

export default class {
    #app;
    #config;

    constructor ( app, config ) {
        this.#app = app;
        this.#config = config;
    }

    // properties
    get app () {
        return this.#app;
    }

    get config () {
        return this.#config;
    }

    // public
    async start () {
        await playwright.chromium.launchServer( {
            "headless": true,
            "port": this.config.port,
            "wsPath": this.config.chromePath,
            "handleSIGHUP": true,
            "handleSIGINT": true,
            "handleSIGTERM": true,
        } );

        console.log( "Chrome: ws://0.0.0.0:" + this.config.port + this.config.chromePath );

        return result( 200 );
    }

    async afterStart () {
        const metadata = {};

        if ( this.config.proxy.enabled ) {
            metadata.proxy = {
                "upstreamPort": this.config.port,
                "serverNames": this.config.proxy.serverNames,
                "servers": [
                    {
                        "port": this.config.proxy.port || this.config.port,
                        "type": "http",
                    },
                ],
            };
        }

        this.app.cluster?.serviceDiscovery.addService( "playwright", this.config.port, {
            metadata,
        } );

        return result( 200 );
    }
}
