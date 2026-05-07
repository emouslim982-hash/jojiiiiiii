function checkLink(){

    let part1 =
    document.getElementById("part1")
    .value
    .trim();

    let part2 =
    document.getElementById("part2")
    .value
    .trim();

    // الحل الصحيح

    let correct1 = "emouslim982";

    let correct2 = "MOUSLIM-AND-HADJER";

    // الرابط النهائي

    let finalLink =
    "https://" +
    correct1 +
    "-hash.github.io/" +
    correct2 +
    "/";

    // الرسالة

    let message =
    document.getElementById("message");

    if(
        part1 === correct1 &&
        part2 === correct2
    ){

        message.innerHTML =
        "❤️ تم حل اللغز بنجاح";

        setTimeout(() => {

            window.location.href =
            finalLink;

        },1500);

    }else{

        message.innerHTML =
        "😢 أحد الأجزاء غير صحيح";

    }

}