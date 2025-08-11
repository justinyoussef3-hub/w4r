controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (JoJo.isHittingTile(CollisionDirection.Bottom)) {
        JoJo.vy = -150
    } else {
        JoJo.vy = -150
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    game.gameOver(false)
})
sprites.onDestroyed(SpriteKind.Projectile, function (sprite) {
    info.changeScoreBy(1)
})
let projectile2: Sprite = null
let exit = 0
let projectile: Sprite = null
let JoJo: Sprite = null
JoJo = sprites.create(img`
    .........ccc............
    .........cccccccc.......
    ......cc..cc55555cc.....
    ......cccc555555555c....
    ......ccb55555555555c...
    ...cc..b55555ff155555c..
    ...cccb5555555ff55d55c..
    ....ccb55555d55555555c..
    .....b55555d5555d5555c..
    ..cc.b555ddd55555bbbbc..
    ..cccd55ddddd5555d555c..
    ...ccdd5dbdddbbbd555c...
    ....bdddb555bbbbbccc....
    ..cccdddb555cbbbbbbc....
    ...ccddddb555cbbbbbbc...
    ....cdddddb555cbbbbbc...
    ...ccddddddb55cbbbbbcc..
    ..ccbddddd55bcbbbbbbcc..
    ccdddddddd5555bbbbbbc...
    cdddddddbdd555bbbbbc....
    .ccddddbbbdd55cbbccc....
    ...cccbbcbddddccdddcc...
    ......cccdd555dcccccc...
    ........cccccccc........
    `, SpriteKind.Player)
scene.setBackgroundColor(1)
JoJo.setPosition(15, 85)
JoJo.ay = 300
tiles.setCurrentTilemap(tilemap`level2`)
game.onUpdateInterval(1500, function () {
    projectile = sprites.createProjectileFromSide(img`
        . . . . 7 7 7 7 7 7 . . . . . . 
        . . . . 7 7 . 7 7 7 7 7 . . . . 
        . . . . 7 7 7 7 7 7 7 7 . . . . 
        . 7 7 7 7 7 7 7 7 7 7 7 . . . . 
        . 7 . . 7 7 7 7 7 7 7 7 . . . . 
        7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 . 
        . . . . 7 7 7 7 7 7 7 7 7 7 . . 
        . . . . 7 7 7 7 7 7 7 7 7 7 . . 
        . . 7 7 7 7 7 7 7 7 7 7 7 7 . . 
        . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 
        . . . . 7 7 7 7 7 7 7 7 7 7 7 . 
        . . . . 7 7 7 7 7 7 7 7 7 7 7 7 
        . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 . 
        . . 7 7 7 7 7 7 7 7 7 7 7 7 . . 
        . . . 7 7 7 7 7 7 7 7 7 7 7 7 . 
        . . . 7 7 7 7 7 7 7 7 7 7 7 7 . 
        `, randint(-200, -120), 0)
    tiles.placeOnTile(projectile, tiles.getTileLocation(9, 5))
    projectile.setFlag(SpriteFlag.AutoDestroy, true)
    exit += 1
    if (exit > 4) {
        pause(100)
        projectile2 = sprites.createProjectileFromSide(img`
            ....................................
            ....................................
            ....................................
            ...............ccffff...............
            ..............cddbbbf...............
            .......ffffffcddbbbf................
            .....ffbbbbbbbbbbbbbcfff.......ccccc
            ...ffbbbbbbbbcbcbbbbbcccff....cdbbbc
            ..fbbbbbbbbbbcbbcbbbbcccccfffcddbbc.
            .fbcbbbbcbbbbbcbcbbbbccccccccbdbbf..
            .fbbbbbfffffbbcbbbbbccccccccccbbcf..
            .ffbb11fffffbbcbbbbcccccccbcffbccf..
            ..ff111111111bbbbccccccbbbcc..fbbcf.
            ....ccccccc111bdbbbfddbccc.....ffbbf
            ........ccccccfbdbbbfcc..........fff
            ...............ffffff...............
            `, randint(-120, 100), 0)
        tiles.placeOnTile(projectile2, tiles.getTileLocation(9, 4))
    }
    if (exit > 4) {
        pause(100)
        projectile2 = sprites.createProjectileFromSide(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . c c c c . . . . 
            . . . . . . c c d d d d c . . . 
            . . . . . c c c c c c d c . . . 
            . . . . c c 4 4 4 4 d c c . . . 
            . . . c 4 d 4 4 4 4 4 1 c . c c 
            . . c 4 4 4 1 4 4 4 4 d 1 c 4 c 
            . c 4 4 4 4 1 4 4 4 4 4 1 c 4 c 
            f 4 4 4 4 4 1 4 4 4 4 4 1 4 4 f 
            f 4 4 4 f 4 1 c c 4 4 4 1 f 4 f 
            f 4 4 4 4 4 1 4 4 f 4 4 d f 4 f 
            . f 4 4 4 4 1 c 4 f 4 d f f f f 
            . . f f 4 d 4 4 f f 4 c f c . . 
            . . . . f f 4 4 4 4 c d b c . . 
            . . . . . . f f f f d d d c . . 
            . . . . . . . . . . c c c . . . 
            `, randint(-120, 100), 0)
        tiles.placeOnTile(projectile2, tiles.getTileLocation(9, 0))
    }
})
