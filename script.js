const player1 = {
  username: "AlexMasterGugu",
  hp: 100,
  money: 1200,
  killcount: 14,
  isAlive: false,
  shoot: function () {
    console.log("---->");
  },
  cheer: function () {
    console.log("I kill", this.username);
  },
  primaryWeapon: {
    name: "MK18",
    headShotDamage: 150,
    bodyShot: 80,
  },
  shootHeadshot: function (target) {
    target.hp = target.hp - this.primaryWeapon.headShotDamage;
  },
};

console.log(player1.hp);

if (player1.killcount >= 5) {
  player1.healingItem = 1;
}

if (!player1.isAlive) {
  delete player1.healingItem;
}

console.log(player1.healingItem);

const player2 = {
  username: "loseb",
  hp: 100,
  money: 1200,
  killcount: 14,
  isAlive: false,
  shoot: function () {
    console.log("---->");
  },
  cheer: function () {
    console.log("I kill", this.username);
  },
  primaryWeapon: {
    name: "MK18",
    headShotDamage: 150,
    bodyShot: 80,
  },
  shootHeadshot: function (target) {
    target.hp = target.hp - this.primaryWeapon.headShotDamage;
  },
  shootBodyshot: function (target) {
    target.hp = target.hp - this.primaryWeapon.bodyShot;
  },
};

player2.shootBodyshot(player1);
console.log(player1.hp);

const round = {
  timeRemainig: 50,
  alivePlayer: [player1, player2],
};

if ((round.timeRemainig = 30)) {
  round.alivePlayer.forEach((player) => (player.hp = player.hp - 20));
}
