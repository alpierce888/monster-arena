class GameScene extends Phaser.Scene {

    constructor() {
        super("GameScene");
    }

    preload() {

        this.load.spritesheet(
            "playerDown",
            "assets/entities/Entities/Characters/Body_A/Animations/Walk_Base/Walk_Down-Sheet.png",
            {
                frameWidth: 64,
                frameHeight: 64
            }
        );

        this.load.spritesheet(
            "playerUp",
            "assets/entities/Entities/Characters/Body_A/Animations/Walk_Base/Walk_Up-Sheet.png",
            {
                frameWidth: 64,
                frameHeight: 64
            }
        );

        this.load.spritesheet(
            "playerSide",
            "assets/entities/Entities/Characters/Body_A/Animations/Walk_Base/Walk_Side-Sheet.png",
            {
                frameWidth: 64,
                frameHeight: 64
            }
        );

    }

    create() {

        // ==========================
        // Animations
        // ==========================

        this.anims.create({
            key: "walk-down",
            frames: this.anims.generateFrameNumbers("playerDown", {
                start: 0,
                end: 5
            }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: "walk-up",
            frames: this.anims.generateFrameNumbers("playerUp", {
                start: 0,
                end: 5
            }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: "walk-side",
            frames: this.anims.generateFrameNumbers("playerSide", {
                start: 0,
                end: 5
            }),
            frameRate: 10,
            repeat: -1
        });

        // ==========================
        // Player
        // ==========================

        this.player = this.add.sprite(
            480,
            270,
            "playerDown",
            0
        );

        this.player.setScale(2);

        // ==========================
        // Keyboard
        // ==========================

        this.keys = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });

    }

    update() {

        const speed = 2;

        // LEFT
        if (this.keys.left.isDown) {

            this.player.x -= speed;

            this.player.setTexture("playerSide");

            this.player.setFlipX(true);

            this.player.play("walk-side", true);

        }

        // RIGHT
        else if (this.keys.right.isDown) {

            this.player.x += speed;

            this.player.setTexture("playerSide");

            this.player.setFlipX(false);

            this.player.play("walk-side", true);

        }

        // UP
        else if (this.keys.up.isDown) {

            this.player.y -= speed;

            this.player.setTexture("playerUp");

            this.player.setFlipX(false);

            this.player.play("walk-up", true);

        }

        // DOWN
        else if (this.keys.down.isDown) {

            this.player.y += speed;

            this.player.setTexture("playerDown");

            this.player.setFlipX(false);

            this.player.play("walk-down", true);

        }

        // IDLE
        else {

            this.player.stop();

            this.player.setFrame(0);

        }

    }

}

const config = {

    type: Phaser.AUTO,

    width: 960,

    height: 540,

    backgroundColor: "#6fbf73",

    pixelArt: true,

    scene: GameScene

};

new Phaser.Game(config);