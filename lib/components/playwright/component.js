import Playwright from "./playwright.js";

export default Super =>
    class extends Super {

        // protected
        async _install () {
            return new Playwright( this.app, this.config );
        }

        async _configure () {
            this.config.nginx.serverNames ||= [ this.app.env.appName ];

            return result( 200 );
        }

        async _start () {
            return this.instance.start();
        }

        async _afterAppStarted () {
            return this.instance.afterAppStarted();
        }
    };
