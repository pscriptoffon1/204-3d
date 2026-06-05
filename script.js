let rotateX = 0, rotateY = 0;

$("#rotateX").click(function () {
    rotateX += 90;
    $(".cube").css("transform", `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
});

$("#rotateY").click(function () {
    rotateY += 90;
    $(".cube").css("transform", `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
});
