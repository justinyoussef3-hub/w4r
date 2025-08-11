def on_a_pressed():
    if JoJo.is_hitting_tile(CollisionDirection.BOTTOM):
        JoJo.vy = -500
controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)

def on_on_overlap(sprite, otherSprite):
    game.game_over(False)
sprites.on_overlap(SpriteKind.player, SpriteKind.projectile, on_on_overlap)

def on_on_destroyed(sprite2):
    info.change_score_by(1)
sprites.on_destroyed(SpriteKind.projectile, on_on_destroyed)

projectile2: Sprite = None
exit2 = 0
projectile: Sprite = None
JoJo: Sprite = None
JoJo = sprites.create(img("""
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
        """),
    SpriteKind.player)
scene.set_background_color(1)
JoJo.set_position(15, 85)
JoJo.ay = 300
tiles.set_current_tilemap(tilemap("""
    level2
    """))

def on_update_interval():
    global projectile, exit2, projectile2
    projectile = sprites.create_projectile_from_side(img("""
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
            """),
        randint(-200, -120),
        0)
    tiles.place_on_tile(projectile, tiles.get_tile_location(9, 5))
    projectile.set_flag(SpriteFlag.AUTO_DESTROY, True)
    exit2 += 1
    if exit2 > 4:
        pause(100)
        projectile2 = sprites.create_projectile_from_side(img("""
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
                """),
            randint(-120, 100),
            0)
        tiles.place_on_tile(projectile2, tiles.get_tile_location(9, 3))
game.on_update_interval(1500, on_update_interval)
