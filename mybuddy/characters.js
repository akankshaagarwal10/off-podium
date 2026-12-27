
/* ==========================================================================
   BUDDY CHARACTER AND WORLD PACK        stage 2 of the build, three.js r128
   ==========================================================================
   MAIN         Buddy, the only hero, and Ori, his bird
   SIDE         Tumble, Earl, Glim, Cobble, Ember, Nib, Pudge, Vesper, Opal, Dot,
                Bao (baker), Mudge, Berry, Clem, Perry, Posy, Milo, Ruby, Finn, Lola, Max, Ivy,
                Princess Juniper, Grumbo, Sir Pocket, Zib
   SKINS        classic (built)
                pirate, wizard, astronaut, cactusCowboy, iceYeti, lava, dj,
                nightGlow, goldenLegend (next stages)
   COLOURS      Body #3BA7F5, belly #FFF3D6, accent #FF6B5B, darkest #1E2A4A.
                Every colour lives in PALETTES below and nowhere else.
   MOODS        happy, listening, excited, proud, surprised, curious, shy, sad,
                scared, hurt, tired, sleepy. Resting faces: nervous, cheery,
                amazed, sassy, smug, calm. talk(true) moves the mouth.

   USE IT IN THE GAME
     const world = createWorld(scene, 'clock');   // or an hour, 0 to 24
     const buddy = createCharacter('Buddy', 'classic');
     scene.add(buddy.group);
     each frame:  world.update(dt, camera);  buddy.update(dt, camera);
     setMood('voice:loud');       // tells every character what just happened
     buddy.setMood('voice:loud'); // or tells just one

   ACTIONS      buddy.play('eat') and so on. The list is in ACTS: pickup, putdown,
                eat, offer, toss, hungry, burp, pat, yawn, sleep, wake, shiver,
                slip, hiccup, tiny, giant, balloon, dance, wave, cheer, shrug,
                sniff, tiptoe, coverEars, comfort, tantrum, rage, flop, knock,
                panic, oops, knead, mop, breathe. Signature moves: storm, boil,
                glow, crumble, roar, blush, wobble, cloak, fan, tuck
   NATURE       createNature('toadstool'), createBackdrop(scene, 'meadow')

   EVENTS FOR setMood
     'voice:loud'   the kid is speaking loud and clear   -> excited
     'voice:start'  the kid has started, still soft      -> listening
     'quiet'        it is the kid's turn, nothing yet    -> listening
     'rest'         nothing is going on                  -> own resting face

   ADD A CHARACTER
     Movement: buddy.walk(speed) keeps the feet in step with the ground.
     1. Add a palette card to PALETTES.
     2. Add an entry to CHARACTERS: its palette, resting mood and
        shape, then sculpt that shape in SHAPES.
     3. Call createCharacter('NewName', 'classic').
   ADD A MOOD
     1. Add a row to MOODS. Anything you leave out uses the happy value.
     2. Point an event at it in REACTIONS.
   ========================================================================== */
(function () {
'use strict';

/* ---------- palette cards ---------- */
const PALETTES = {
  buddy: {
    body: '#3BA7F5', belly: '#FFF3D6', accent: '#FF6B5B', dark: '#1E2A4A',
    earInner: '#A9DBFF', shade: '#7C9BE0', rim: '#D6F0FF', brow: '#2467B8',
    irisDeep: '#3A1C2E', iris: '#A8502F', irisGlow: '#FFB45E',
    cheek: '#FF8E86', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  milo: {
    body: '#F0C27B', belly: '#FFF3D6', accent: '#2FA8A0', dark: '#1E2A4A', c5: '#E8623F', c6: '#8A5A3C', earInner: '#8A5A3C', shade: '#A98FC0', rim: '#FFF0D0', brow: '#8A5A3C',
    irisDeep: '#2A2036', iris: '#5B8A3A', irisGlow: '#D7F08A', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  ruby: {
    body: '#F0527A', belly: '#FFEBDD', accent: '#28C2D1', dark: '#1E2A4A', c5: '#FFFFFF', c6: '#FFFFFF', earInner: '#FFB9C6', shade: '#A274CF', rim: '#FFDCE8', brow: '#B02A55',
    irisDeep: '#3A1030', iris: '#A3264F', irisGlow: '#FF9FC0', cheek: '#FF7F8C', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  finn: {
    body: '#FF9A3D', belly: '#FFF0C9', accent: '#2FC0C8', dark: '#1E2A4A', c5: '#EE6F2A', c6: '#FFFFFF', earInner: '#2FC0C8', shade: '#C87FB4', rim: '#FFF0C4', brow: '#C9551B',
    irisDeep: '#0F2E4A', iris: '#1D7FA8', irisGlow: '#8FF0F4', cheek: '#FF7F6A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  lola: {
    body: '#5A5480', belly: '#F7EFFF', accent: '#F0609E', dark: '#1E2A4A', c5: '#FFC94D', c6: '#FFFFFF', earInner: '#F59AC0', shade: '#7D7CC9', rim: '#D9D4FF', brow: '#322E55',
    irisDeep: '#1C3A2E', iris: '#3DA86A', irisGlow: '#D6FF8F', cheek: '#F58AB4', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  max: {
    body: '#C98A5C', belly: '#FBE3C4', accent: '#A6D93B', dark: '#1E2A4A', c5: '#3A4A8C', c6: '#FFC94D', earInner: '#FBE3C4', shade: '#9A80BE', rim: '#FFE6C8', brow: '#7A4526',
    irisDeep: '#33180F', iris: '#B0601E', irisGlow: '#FFD35E', cheek: '#F58A6A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  ivy: {
    body: '#D5EDB4', belly: '#F8FCE4', accent: '#4DAF5B', dark: '#1E2A4A', c5: '#B79AE0', c6: '#C9EFA0', earInner: '#4DAF5B', shade: '#8FA6D8', rim: '#F6FFE0', brow: '#5E9A4E',
    irisDeep: '#22402B', iris: '#4C9A55', irisGlow: '#E2F78A', cheek: '#FFA79A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  ori: {
    body: '#FFD45C', belly: '#FFFBEA', accent: '#FF8A5C', dark: '#1E2A4A', c5: '#FFF1B8', c6: '#FFFFFF', earInner: '#FF8A5C', shade: '#C79ACB', rim: '#FFF7CF', brow: '#D99A1F',
    irisDeep: '#2B1E3A', iris: '#3A4F9C', irisGlow: '#A9D8FF', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  bao: {
    body: '#E9B06C', belly: '#FFF0D6', accent: '#F2683C', dark: '#1E2A4A', c5: '#FFFFFF', c6: '#B4703E', earInner: '#B4703E', shade: '#A98FC4', rim: '#FFEBC9', brow: '#8F5630',
    irisDeep: '#2B1712', iris: '#6B3A22', irisGlow: '#E8A35E', cheek: '#FF8E7A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  berry: {
    body: '#F2455F', belly: '#F6C9A0', accent: '#4DB45C', dark: '#1E2A4A', c5: '#FFE59A', c6: '#5A3422', earInner: '#4DB45C', shade: '#9C6BC4', rim: '#FFD3DA', brow: '#5A3422',
    irisDeep: '#2B1712', iris: '#7A4322', irisGlow: '#F0A860', cheek: '#FF7A6E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  orange: {
    body: '#FF9B2F', belly: '#A9714A', accent: '#3F9F5C', dark: '#1E2A4A', c5: '#F27F14', c6: '#231A2E', earInner: '#3F9F5C', shade: '#B178B8', rim: '#FFE7B8', brow: '#231A2E',
    irisDeep: '#1C1420', iris: '#4A2C1E', irisGlow: '#C98A5A', cheek: '#E8704E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  pear: {
    body: '#BFD94A', belly: '#FFE0C8', accent: '#8A5A3C', dark: '#1E2A4A', c5: '#A3BE34', c6: '#E8B84A', earInner: '#8A5A3C', shade: '#8C94C8', rim: '#F6FFC4', brow: '#B9822A',
    irisDeep: '#16382E', iris: '#2F8F63', irisGlow: '#B4F0A0', cheek: '#FF9A8A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  mudge: {
    body: '#8FA857', belly: '#D9DEA2', accent: '#E07B39', dark: '#1E2A4A', c5: '#B9744F', c6: '#6B7F3E', earInner: '#D9DEA2', shade: '#6E7FB8', rim: '#EEF5C0', brow: '#4B5A28',
    irisDeep: '#3A2A10', iris: '#C9901F', irisGlow: '#FFE27A', cheek: '#E88A5E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  tumble: {
    body: '#F6F4FF', belly: '#5B6190', accent: '#FFC94D', dark: '#1E2A4A', c5: '#A6B4EA', c6: '#2E3560', earInner: '#5B6190', shade: '#93A0DE', rim: '#FFFFFF', brow: '#E9ECFF',
    irisDeep: '#141A3A', iris: '#4E7FE0', irisGlow: '#C9ECFF', cheek: '#FF9FB0', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  earl: {
    body: '#FFFBF2', belly: '#F9D2D8', accent: '#3D6FD9', dark: '#1E2A4A', c5: '#FFC94D', c6: '#FFFFFF', earInner: '#F9D2D8', shade: '#9FB0E0', rim: '#FFFFFF', brow: '#3D6FD9',
    irisDeep: '#14204A', iris: '#2F62C9', irisGlow: '#A9D4FF', cheek: '#FF9A9A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  glim: {
    body: '#8FB6FF', belly: '#FFD0F0', accent: '#FFFFFF', dark: '#1E2A4A', c5: '#FFE48A', c6: '#FFFFFF', earInner: '#FFFFFF', shade: '#8A7BE0', rim: '#F0F6FF', brow: '#4A62C9',
    irisDeep: '#1C1650', iris: '#5A43C9', irisGlow: '#FFB8F0', cheek: '#FF9FCB', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  cobble: {
    body: '#A7A5BE', belly: '#D3D0E0', accent: '#86BE5A', dark: '#1E2A4A', c5: '#86849F', c6: '#FFFFFF', earInner: '#FFFFFF', shade: '#6F72A8', rim: '#E9ECFF', brow: '#5C8A3A',
    irisDeep: '#173A44', iris: '#2C98A4', irisGlow: '#B0FFF4', cheek: '#E8A0A8', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  ember: {
    body: '#2C9C9C', belly: '#FFE3A8', accent: '#FF7A45', dark: '#1E2A4A', c5: '#52C4B4', c6: '#FFFFFF', earInner: '#FF7A45', shade: '#5A78C0', rim: '#D0FFF4', brow: '#14606A',
    irisDeep: '#3A1420', iris: '#D9512C', irisGlow: '#FFD45C', cheek: '#FF8E7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  nib: {
    body: '#6C86F0', belly: '#FFD3DC', accent: '#FF8A5C', dark: '#1E2A4A', c5: '#F59AB8', c6: '#FFFFFF', earInner: '#F59AB8', shade: '#6A5CC8', rim: '#DCE6FF', brow: '#3A4DB0',
    irisDeep: '#1A1450', iris: '#3A2F9C', irisGlow: '#B0C0FF', cheek: '#FF93A8', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  pudge: {
    body: '#FFE39A', belly: '#FFF3CC', accent: '#A8552A', dark: '#1E2A4A', c5: '#E08A4A', c6: '#FFFBF0', earInner: '#FFF3CC', shade: '#C98BB0', rim: '#FFFBE0', brow: '#B9702A',
    irisDeep: '#3A1C14', iris: '#8A4A24', irisGlow: '#FFC27A', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  vesper: {
    body: '#4A4A86', belly: '#E3DAFF', accent: '#FFE68A', dark: '#1E2A4A', c5: '#CFC2F5', c6: '#2C2C5E', earInner: '#E59AC8', shade: '#5C5CB8', rim: '#C9CCFF', brow: '#23234E',
    irisDeep: '#4A3410', iris: '#E0A21C', irisGlow: '#FFF3A0', cheek: '#F59AC0', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  opal: {
    body: '#FBF7FF', belly: '#FFFFFF', accent: '#22B0A4', dark: '#1E2A4A', c5: '#EE86B7', c6: '#C4E8F2', earInner: '#22B0A4', shade: '#B4A4E4', rim: '#FFFFFF', brow: '#A98FC9',
    irisDeep: '#1C3A5A', iris: '#1F8FB0', irisGlow: '#A0FFF0', cheek: '#FF9FBE', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  dot: {
    body: '#F0503C', belly: '#FFE3C8', accent: '#2C3260', dark: '#1E2A4A', c5: '#FFFFFF', c6: '#FFFFFF', earInner: '#FFFFFF', shade: '#8A5CC0', rim: '#FFD9D0', brow: '#2C3260',
    irisDeep: '#1A1C3C', iris: '#3C4A9C', irisGlow: '#A8C8FF', cheek: '#FF8E7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  posy: {
    body: '#FF8FB8', belly: '#FFE9A8', accent: '#4DAF5B', dark: '#1E2A4A', c5: '#FFFFFF', c6: '#FFFFFF', earInner: '#FFC9DC', shade: '#B08AD0', rim: '#FFE3EE', brow: '#C98A3A',
    irisDeep: '#3A1A2A', iris: '#8A3A5E', irisGlow: '#FFB8D0', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  juniper: {
    body: '#54306B', belly: '#C98A5E', accent: '#FFB627', dark: '#1E2A4A', c5: '#17A398', c6: '#8A4B32',
    earInner: '#6B4288', shade: '#8E84C8', rim: '#E6D6FF', brow: '#3D2150',
    irisDeep: '#12333A', iris: '#1C8C7E', irisGlow: '#8FF0C8', cheek: '#E8745C', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  grumbo: {
    body: '#9B7BE0', belly: '#FFD9B8', accent: '#FFD24A', dark: '#1E2A4A', c5: '#C9B4F5', c6: '#7E5FC7',
    earInner: '#FFB9A8', shade: '#8C82D8', rim: '#EBDDFF', brow: '#5D41A3',
    irisDeep: '#23203F', iris: '#4B4A9C', irisGlow: '#A9C6FF', cheek: '#FF8E86', mouth: '#7A2B4A', tongue: '#FF8E86'
  },
  pocket: {
    body: '#B9C6E2', belly: '#FFD8BC', accent: '#3D5BD9', dark: '#1E2A4A', c5: '#E98A3A', c6: '#FFFFFF',
    earInner: '#FFFFFF', shade: '#8390C4', rim: '#FFFFFF', brow: '#B9601F',
    irisDeep: '#17315C', iris: '#2F78C8', irisGlow: '#9BE0FF', cheek: '#FF8E86', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  zib: {
    body: '#7FE8C4', belly: '#E9FFF2', accent: '#FF7AC6', dark: '#1E2A4A', c5: '#4CC9AE', c6: '#FFFFFF',
    earInner: '#FF7AC6', shade: '#79A6DD', rim: '#F2FFE0', brow: '#2E9C8A',
    irisDeep: '#3A1560', iris: '#8A3FC4', irisGlow: '#FFA8EA', cheek: '#FF9CCB', mouth: '#7A2B6A', tongue: '#FF7AC6'
  },
  pip: {
    dark: '#1E2A4A', body: '#4DB2F7', belly: '#FFFBEA', accent: '#FFC23D', c5: '#2E86DB', c6: '#FFFFFF', earInner: '#FFFFFF', shade: '#7C9BE0', rim: '#DDF3FF', brow: '#2467B8',
    irisDeep: '#2B1712', iris: '#7A4322', irisGlow: '#F0A860', cheek: '#FF8E7A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  clara: {
    dark: '#1E2A4A', body: '#CDB8F5', belly: '#FBF1FF', accent: '#FFC94D', c5: '#3E9C94', c6: '#8E6BC9', earInner: '#FFFFFF', shade: '#8C82D8', rim: '#F3E8FF', brow: '#6B4AA8',
    irisDeep: '#0E3038', iris: '#1C8C94', irisGlow: '#A0FFF0', cheek: '#FF9A8E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  otto: {
    dark: '#1E2A4A', body: '#C98A52', belly: '#FFF0D6', accent: '#E8503F', c5: '#FFFFFF', c6: '#8A5A3C', earInner: '#FFC9A8', shade: '#9C82BC', rim: '#FFE6C4', brow: '#6E4327',
    irisDeep: '#2B1712', iris: '#7A4322', irisGlow: '#F0A860', cheek: '#FF8E7A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  gus: {
    dark: '#1E2A4A', body: '#8FAE6A', belly: '#EFE6C4', accent: '#F2883C', c5: '#FFD9A0', c6: '#5E6B40', earInner: '#FFFFFF', shade: '#6E7FB8', rim: '#EEF5C0', brow: '#4B5A28',
    irisDeep: '#3A2410', iris: '#C9801F', irisGlow: '#FFE27A', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  pickett: {
    dark: '#1E2A4A', body: '#E8793A', belly: '#FFF6E6', accent: '#E8405A', c5: '#F5BE3A', c6: '#7A3F22', earInner: '#FFFFFF', shade: '#A97BB8', rim: '#FFE9B8', brow: '#7A3F22',
    irisDeep: '#16382E', iris: '#2F8F63', irisGlow: '#B4F0A0', cheek: '#FF9A8A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  grandpa: {
    dark: '#1E2A4A', body: '#DCC4A0', belly: '#FBF3E2', accent: '#6FA39C', c5: '#FFFFFF', c6: '#A38A78', earInner: '#A38A78', shade: '#A898B8', rim: '#FFF6E0', brow: '#FFFFFF',
    irisDeep: '#16382E', iris: '#2F8F63', irisGlow: '#B4F0A0', cheek: '#FF9A8A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  rosie: {
    dark: '#1E2A4A', body: '#FF8272', belly: '#FFEBDD', accent: '#FFC94D', c5: '#7A4FC0', c6: '#3A3568', earInner: '#FFFFFF', shade: '#B070B8', rim: '#FFE0D8', brow: '#B8433F',
    irisDeep: '#2A1240', iris: '#6B3FA0', irisGlow: '#E0B4FF', cheek: '#FF9FBE', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  dex: {
    dark: '#1E2A4A', body: '#2CA9A4', belly: '#D9F7EC', accent: '#FF7A45', c5: '#2C3E78', c6: '#24505E', earInner: '#A0EADD', shade: '#4F78C0', rim: '#CFFFF4', brow: '#14606A',
    irisDeep: '#3A2410', iris: '#C9801F', irisGlow: '#FFE27A', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  benny: {
    dark: '#1E2A4A', body: '#9A74DC', belly: '#F7E4FF', accent: '#FFC94D', c5: '#FF8FB8', c6: '#5A3FA0', earInner: '#F7C4E8', shade: '#7A6CD0', rim: '#EEDFFF', brow: '#5A3FA0',
    irisDeep: '#14204A', iris: '#2F62C9', irisGlow: '#A9D4FF', cheek: '#FF9A9A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  nell: {
    dark: '#1E2A4A', body: '#8A4F2D', belly: '#F5C9A2', accent: '#E8604C', c5: '#3E86D8', c6: '#4A5688', earInner: '#FFFFFF', shade: '#A984B8', rim: '#FFE9D6', brow: '#6B3A20',
    irisDeep: '#16382E', iris: '#2F8F63', irisGlow: '#B4F0A0', cheek: '#FF9A8A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  hattie: {
    dark: '#1E2A4A', body: '#C9B49A', belly: '#EDB48C', accent: '#E2503F', c5: '#4F7FC4', c6: '#4F9C6A', earInner: '#FFFFFF', shade: '#A584B4', rim: '#FFEBD8', brow: '#9A8468',
    irisDeep: '#14204A', iris: '#2F62C9', irisGlow: '#A9D4FF', cheek: '#FF9A9A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  goat1: {
    dark: '#1E2A4A', body: '#A56B40', belly: '#F2DDBE', accent: '#FF9AAA', c5: '#A56B40', c6: '#4A3226', earInner: '#F5B8A8', shade: '#8A74AC', rim: '#FFE4C4', brow: '#6B3F22',
    irisDeep: '#3A2410', iris: '#C9801F', irisGlow: '#FFE27A', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  goat2: {
    dark: '#1E2A4A', body: '#FBF8F2', belly: '#FFE3DC', accent: '#FF9AAA', c5: '#333A5C', c6: '#333A5C', earInner: '#F5B8A8', shade: '#9C9CD0', rim: '#FFFFFF', brow: '#333A5C',
    irisDeep: '#3A2410', iris: '#C9801F', irisGlow: '#FFE27A', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  goat3: {
    dark: '#1E2A4A', body: '#A9B0C4', belly: '#EDEFF6', accent: '#FF9AAA', c5: '#A9B0C4', c6: '#5C6480', earInner: '#F5B8A8', shade: '#7C84B8', rim: '#F2F6FF', brow: '#5C6480',
    irisDeep: '#14204A', iris: '#2F62C9', irisGlow: '#A9D4FF', cheek: '#FF9A9A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  goat4: {
    dark: '#1E2A4A', body: '#F7E3BE', belly: '#FFF6E6', accent: '#FF9AAA', c5: '#C98A52', c6: '#8A5A3C', earInner: '#F5B8A8', shade: '#A98FC0', rim: '#FFF6DC', brow: '#8A5A3C',
    irisDeep: '#16382E', iris: '#2F8F63', irisGlow: '#B4F0A0', cheek: '#FF9A8A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  pudding: {
    dark: '#1E2A4A', body: '#FFFDF8', belly: '#FFF3EC', accent: '#FF9AB4', c5: '#FFFDF8', c6: '#FFC4CF', earInner: '#FFC4CF', shade: '#A8A4DC', rim: '#FFFFFF', brow: '#D9C4B4',
    irisDeep: '#14204A', iris: '#2F62C9', irisGlow: '#A9D4FF', cheek: '#FF9A9A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  cow: {
    dark: '#1E2A4A', body: '#FFFDF8', belly: '#FFC4C4', accent: '#FF9AAA', c5: '#5A3F38', c6: '#5A3F38', earInner: '#FFC4C4', shade: '#9C9CD0', rim: '#FFFFFF', brow: '#5A3F38',
    irisDeep: '#2B1712', iris: '#7A4322', irisGlow: '#F0A860', cheek: '#FF8E7A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  pig: {
    dark: '#1E2A4A', body: '#FFB3C0', belly: '#FF93A8', accent: '#FF93A8', c5: '#FFB3C0', c6: '#C9566E', earInner: '#FF93A8', shade: '#B07CC4', rim: '#FFE4E9', brow: '#D96C84',
    irisDeep: '#14204A', iris: '#2F62C9', irisGlow: '#A9D4FF', cheek: '#FF9A9A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  sheep: {
    dark: '#1E2A4A', body: '#FFFBF2', belly: '#5A4A58', accent: '#FF9AAA', c5: '#FFFBF2', c6: '#3A3040', earInner: '#5A4A58', shade: '#A4A0D4', rim: '#FFFFFF', brow: '#FFFBF2',
    irisDeep: '#3A2410', iris: '#C9801F', irisGlow: '#FFE27A', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  duck: {
    dark: '#1E2A4A', body: '#FFFDF6', belly: '#FFFFFF', accent: '#FF9A3D', c5: '#E4EEFA', c6: '#FF9A3D', earInner: '#FFFFFF', shade: '#96A4DC', rim: '#FFFFFF', brow: '#C9A46A',
    irisDeep: '#14204A', iris: '#2F62C9', irisGlow: '#A9D4FF', cheek: '#FF9A9A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  hen: {
    dark: '#1E2A4A', body: '#D9804A', belly: '#FFF0D6', accent: '#E8405A', c5: '#F2B27A', c6: '#FFB02E', earInner: '#FFFFFF', shade: '#A47CB4', rim: '#FFE8CC', brow: '#8A4A26',
    irisDeep: '#3A2410', iris: '#C9801F', irisGlow: '#FFE27A', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  marco: {
    dark: '#1E2A4A', body: '#FFE2A8', belly: '#FFF6E0', accent: '#FF6B5B', c5: '#5CBF6A', c6: '#8A5A3C', earInner: '#FFFFFF', shade: '#A98FC0', rim: '#FFF8DC', brow: '#8A5A3C',
    irisDeep: '#0E3038', iris: '#1C8C94', irisGlow: '#A0FFF0', cheek: '#FF9A8E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  tess: {
    dark: '#1E2A4A', body: '#E88A4A', belly: '#FFEFD9', accent: '#FF5F9A', c5: '#35C2C9', c6: '#8A3F2A', earInner: '#FFFFFF', shade: '#A97BC0', rim: '#FFE4C8', brow: '#8A3F2A',
    irisDeep: '#16382E', iris: '#2F8F63', irisGlow: '#B4F0A0', cheek: '#FF9A8A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  barnaby: {
    dark: '#1E2A4A', body: '#9C7A6A', belly: '#F0DCC8', accent: '#FFC94D', c5: '#2F7F8C', c6: '#4A4468', earInner: '#FFFFFF', shade: '#7F78B4', rim: '#F7E6D8', brow: '#5A4238',
    irisDeep: '#14204A', iris: '#2F62C9', irisGlow: '#A9D4FF', cheek: '#FF9A9A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  kit: {
    dark: '#1E2A4A', body: '#6CC25A', belly: '#F3FBD0', accent: '#FFFFFF', c5: '#E8453F', c6: '#2F7A44', earInner: '#FFFFFF', shade: '#4F88B8', rim: '#E4FFC8', brow: '#2F7A44',
    irisDeep: '#3A2410', iris: '#C9801F', irisGlow: '#FFE27A', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  mutter: {
    dark: '#1E2A4A', body: '#9AA0B4', belly: '#F4F4F8', accent: '#4F7FC4', c5: '#FF6B5B', c6: '#3A3F58', earInner: '#FFFFFF', shade: '#6E74A8', rim: '#F2F6FF', brow: '#3A3F58',
    irisDeep: '#3A2410', iris: '#C9801F', irisGlow: '#FFE27A', cheek: '#FF9A7E', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  smirk: {
    dark: '#1E2A4A', body: '#B09A86', belly: '#FBF1E4', accent: '#8E5FC4', c5: '#FF6B5B', c6: '#4A3A38', earInner: '#FFFFFF', shade: '#8478B0', rim: '#FFF3E4', brow: '#4A3A38',
    irisDeep: '#16382E', iris: '#2F8F63', irisGlow: '#B4F0A0', cheek: '#FF9A8A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  squeak: {
    dark: '#1E2A4A', body: '#C2B8CC', belly: '#FFFAFF', accent: '#4FB08A', c5: '#FF6B5B', c6: '#554A68', earInner: '#FFFFFF', shade: '#8C84C0', rim: '#FFFFFF', brow: '#554A68',
    irisDeep: '#14204A', iris: '#2F62C9', irisGlow: '#A9D4FF', cheek: '#FF9A9A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  gloria: {
    dark: '#1E2A4A', body: '#D9C3A0', belly: '#FFF6E6', accent: '#8A3FC0', c5: '#E8B4F0', c6: '#E8405A', earInner: '#FFFFFF', shade: '#5E3FA8', rim: '#FBE9FF', brow: '#7A2F3A',
    irisDeep: '#16382E', iris: '#2F8F63', irisGlow: '#B4F0A0', cheek: '#FF9A8A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  murk: {
    dark: '#1E2A4A', body: '#7A8098', belly: '#CDD2DE', accent: '#5A6078', c5: '#E8A8A8', c6: '#5A6078', earInner: '#FFFFFF', shade: '#4A5078', rim: '#E0E4F0', brow: '#3E4358',
    irisDeep: '#14204A', iris: '#2F62C9', irisGlow: '#A9D4FF', cheek: '#FF9A9A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  captain: {
    dark: '#1E2A4A', body: '#FF9A3D', belly: '#FFF0C8', accent: '#FF6B4A', c5: '#FFFFFF', c6: '#FFFFFF', earInner: '#FFFFFF', shade: '#C98AC0', rim: '#FFF0D0', brow: '#C9601F',
    irisDeep: '#2B1712', iris: '#7A4322', irisGlow: '#F0A860', cheek: '#FF8E7A', mouth: '#8E2C45', tongue: '#FF8E86'
  },
  world: {
    grassDark: '#3F9F5C', grass: '#62BE5E', grassLight: '#A5DB68',
    path: '#F1D3A2', pathEdge: '#DDB682', pebble: '#D9D3CB',
    trunk: '#9A6A4B', leafDark: '#2F8F63', leaf: '#5CBF6A', leafLight: '#B4E070',
    petals: ['#FF6B5B', '#FFF3D6', '#FFC94D', '#F7A8C4'], petalCentre: '#FFC94D',
    dark: '#1E2A4A'
  }
};

/* ---------- characters, moods and what triggers them ---------- */
const CHARACTERS = {
  /* size: 1 is Buddy. A real kingdom has people of every size */
  Buddy:   { palette: 'buddy',   shape: 'buddy',   rest: 'happy' },
  Ori:     { palette: 'ori',     shape: 'ori',     rest: 'curious', size: .58, fly: true },  // Buddy's bird
  /* everyone below is a side character: story, quest or picture book */
  Milo:    { palette: 'milo',    shape: 'milo',    rest: 'nervous', size: 1.22 },
  Ruby:    { palette: 'ruby',    shape: 'ruby',    rest: 'cheery',  size: .92 },
  Finn:    { palette: 'finn',    shape: 'finn',    rest: 'amazed',  size: .72 },
  Lola:    { palette: 'lola',    shape: 'lola',    rest: 'sassy',   size: .80 },
  Max:     { palette: 'max',     shape: 'max',     rest: 'smug',    size: .98 },
  Ivy:     { palette: 'ivy',     shape: 'ivy',     rest: 'calm',    size: 1.12 },
  Bao:     { palette: 'bao',     shape: 'bao',     rest: 'happy',   size: 1.38 },               // the baker
  Mudge:   { palette: 'mudge',   shape: 'mudge',   rest: 'shy',     size: 1.62, stride: 1.2 },  // cleaner, ugly and lovely
  Berry:   { palette: 'berry',   shape: 'tot',     rest: 'curious', size: .62 },                // strawberry suit, big feelings
  Clem:    { palette: 'orange',  shape: 'tot',     rest: 'happy',   size: .56 },                // orange suit
  Perry:   { palette: 'pear',    shape: 'tot',     rest: 'shy',     size: .68 },                // pear suit
  Posy:    { palette: 'posy',    shape: 'posy',    rest: 'happy',   size: .26 },                // a flower, smaller than Buddy's foot
  Tumble:  { palette: 'tumble',  shape: 'tumble',  rest: 'shy',     size: 1.15 },               // lamb and rain cloud
  Earl:    { palette: 'earl',    shape: 'earl',    rest: 'happy',   size: 1.30 },               // teapot and elephant
  Glim:    { palette: 'glim',    shape: 'glim',    rest: 'curious', size: .84 },                // lantern jellyfish
  Cobble:  { palette: 'cobble',  shape: 'cobble',  rest: 'calm',    size: 2.05, stride: 1.1 },  // boulder with a garden on top
  Ember:   { palette: 'ember',   shape: 'ember',   rest: 'proud',   size: 1.05 },               // picture book dragon
  Nib:     { palette: 'nib',     shape: 'nib',     rest: 'shy',     size: .90 },                // octopus in a woolly hat
  Pudge:   { palette: 'pudge',   shape: 'pudge',   rest: 'cheery',  size: .74 },                // a pudding
  Vesper:  { palette: 'vesper',  shape: 'vesper',  rest: 'sleepy2', size: .88 },                // moon moth bat
  Opal:    { palette: 'opal',    shape: 'opal',    rest: 'sassy',   size: 1.18 },               // peahen with a jewelled fan
  Dot:     { palette: 'dot',     shape: 'dot',     rest: 'curious', size: .20 },                // ladybird
  /* the people of Marmalade Town */
  Pip: { palette: 'pip', shape: 'pip', rest: 'calm', size: 0.46, fly: true },
  Clara: { palette: 'clara', shape: 'clara', rest: 'happy', size: 1.12 },
  Otto: { palette: 'otto', shape: 'otto', rest: 'happy', size: 1.4 },
  Gus: { palette: 'gus', shape: 'gus', rest: 'sleepy2', size: 1.18, stride: 1.6 },
  Pickett: { palette: 'pickett', shape: 'pickett', rest: 'smug', size: 1.26 },
  Grandpa: { palette: 'grandpa', shape: 'grandpa', rest: 'happy', size: 0.86 },
  Rosie: { palette: 'rosie', shape: 'rosie', rest: 'cheery', size: 1.0 },
  Dex: { palette: 'dex', shape: 'dex', rest: 'cheery', size: 1.08 },
  Benny: { palette: 'benny', shape: 'benny', rest: 'proud', size: 0.72 },
  Nell: { palette: 'nell', shape: 'nell', rest: 'shy', size: 0.94 },
  Hattie: { palette: 'hattie', shape: 'hattie', rest: 'cheery', size: 1.12 },
  Pudding: { palette: 'pudding', shape: 'pudding', rest: 'curious', size: 0.42 },
  Biscuit: { palette: 'goat1', shape: 'goat', rest: 'happy', size: 0.86 },
  Domino: { palette: 'goat2', shape: 'goat', rest: 'smug', size: 0.72 },
  Cloudy: { palette: 'goat3', shape: 'goat', rest: 'sleepy2', size: 0.76 },
  Freckles: { palette: 'goat4', shape: 'goat', rest: 'curious', size: 0.66 },
  Cow: { palette: 'cow', shape: 'cow', rest: 'calm', size: 1.28 },
  Pig: { palette: 'pig', shape: 'pig', rest: 'happy', size: 0.86 },
  Sheep: { palette: 'sheep', shape: 'sheep', rest: 'happy', size: 0.92 },
  Duck: { palette: 'duck', shape: 'duck', rest: 'curious', size: 0.56 },
  Hen: { palette: 'hen', shape: 'hen', rest: 'surprised', size: 0.56 },
  Marco: { palette: 'marco', shape: 'marco', rest: 'calm', size: 1.18 },
  Tess: { palette: 'tess', shape: 'tess', rest: 'cheery', size: 0.86 },
  Barnaby: { palette: 'barnaby', shape: 'barnaby', rest: 'happy', size: 1.16 },
  Kit: { palette: 'kit', shape: 'kit', rest: 'cheery', size: 1.05 },
  Captain: { palette: 'captain', shape: 'captain', rest: 'amazed', size: 0.4 },
  Mutter: { palette: 'mutter', shape: 'mumble', rest: 'smug', size: 1.0 },
  Smirk: { palette: 'smirk', shape: 'mumble', rest: 'sassy', size: 0.86 },
  Squeak: { palette: 'squeak', shape: 'mumble', rest: 'shy', size: 0.6 },
  Gloria: { palette: 'gloria', shape: 'gloria', rest: 'smug', size: 1.16 },
  Murk: { palette: 'murk', shape: 'murk', rest: 'grumpy', size: 1.42 },
  Traveller: { palette: 'juniper', shape: 'juniper2', rest: 'sad', size: 1.16 },
  Juniper: { palette: 'juniper', shape: 'juniper', rest: 'happy',   size: 1.16 },
  Grumbo:  { palette: 'grumbo',  shape: 'grumbo',  rest: 'shy',     size: 2.7, stride: 1.2 },
  Pocket:  { palette: 'pocket',  shape: 'pocket',  rest: 'proud',   size: .60 },
  Zib:     { palette: 'zib',     shape: 'zib',     rest: 'curious', size: .82 }
};

/* lids: 1 wide open, 0 shut. arch: 1 turns shut eyes into a happy ^ ^.
   armL / armR: how far each arm lifts, in radians. ear: 1 pricked up, 0 relaxed. */
const MOODS = {
  happy:     { lids: .94, arch: 0, slant: 0, pupil: 1,    browY: 0,   browTilt: .16, browLift: 0,
               mouthW: .21, smile: .16, open: 0,   round: 0,  smirk: .03, tongue: 0, cheek: .70,
               lean: 0,   tilt: 0,    twist: 0,    armL: -.22, armR: -.22, armLf: 0, armRf: 0, ear: .5, bob: 0, shake: 0, pant: 0, sink: 0 },
  listening: { lids: 1,   pupil: 1.08, browY: .7,  browTilt: .24, browLift: .5, mouthW: .13, smile: .10, open: .10, round: .8, smirk: 0, cheek: .60,
               lean: .16, tilt: -.16, twist: -.06, armL: -.05, armR: .98, armLf: -.25, armRf: -.10, ear: 1 },
  excited:   { lids: 0,   arch: 1, browY: .9, browTilt: .22, mouthW: .31, smile: .13, open: .39, smirk: 0, tongue: 1, cheek: 1,
               lean: -.05, armL: .92, armR: .92, armLf: -.1, armRf: -.1, ear: .9, bob: 1 },
  proud:     { lids: .84, slant: .05, browY: .3, browTilt: .02, browLift: .3, mouthW: .24, smile: .20, smirk: .10, cheek: .9, lean: -.12, armL: .12, armR: .12, armLf: .5, armRf: .5, ear: .9 },
  surprised: { lids: 1,   pupil: .74, browY: 1.5, browTilt: .1, mouthW: .12, smile: 0, open: .26, round: 1, smirk: 0, lean: -.10, armL: .45, armR: .45, armLf: -.3, armRf: -.3, ear: 1 },
  curious:   { lids: 1,   pupil: 1.05, browY: .5, browTilt: .1, browLift: .9, mouthW: .13, smile: .08, smirk: .12, lean: .08, tilt: .17, armR: .30, armRf: -.7, ear: .85 },
  shy:       { lids: .92, slant: -.12, pupil: 1.12, browY: .3, browTilt: .42, mouthW: .13, smile: .10, smirk: .10, cheek: 1.25, lean: .07, tilt: .14, twist: .14, armL: -.12, armR: -.12, armLf: -.55, armRf: -.55, ear: .15 },
  sad:       { lids: .94, slant: -.24, pupil: 1.14, browY: .35, browTilt: .62, mouthW: .17, smile: -.15, smirk: 0, cheek: .5, lean: .17, armL: -.30, armR: -.30, ear: -.5, sink: .4 },
  scared:    { lids: 1, slant: -.08,  pupil: .62, browY: .9, browTilt: .60, mouthW: .20, smile: -.06, open: .13, round: .2, smirk: 0, cheek: .3, lean: -.08, armL: .15, armR: .15, armLf: -1.0, armRf: -1.0, ear: -.6, shake: 1, sink: .5 },
  hurt:      { lids: 0,   arch: -.35, browY: -.2, browTilt: .75, mouthW: .24, smile: -.12, open: .22, round: 0, smirk: .08, cheek: 1.1, lean: .10, tilt: .12, armL: .62, armR: .10, armLf: -.8, armRf: -1.0, ear: -.7, shake: .55, sink: .7 },
  tired:     { lids: .52, slant: -.16, pupil: 1.02, browY: -.1, browTilt: .45, mouthW: .17, smile: -.02, open: .15, round: .6, smirk: 0, tongue: .8, cheek: 1, lean: .24, armL: -.34, armR: -.34, armLf: -.25, armRf: -.25, ear: -.7, pant: 1, sink: .5 },
  angry:     { lids: .86, slant: .34, pupil: .86, browY: -.7, browTilt: -.62, mouthW: .24, smile: -.13, open: .10, round: 0, smirk: 0, cheek: 1.2, lean: .06, armL: .05, armR: .05, ear: -.5, shake: .25 },
  crying:    { lids: 0,   arch: -.45, browY: .5, browTilt: .75, mouthW: .33, smile: -.10, open: .50, round: .35, smirk: 0, tongue: 1, cheek: 1.4, ear: -.7 },
  hungry:    { lids: .84, slant: -.16, pupil: 1.14, browY: .3, browTilt: .5, mouthW: .20, smile: -.03, open: .10, round: .3, smirk: 0, tongue: .9, cheek: .5, ear: -.4 },
  bloated:   { lids: .56, slant: -.08, browY: .2, browTilt: .4, mouthW: .13, smile: -.05, open: 0, smirk: .06, cheek: 1.1, lean: -.10, armL: .10, armR: .10, ear: -.3 },
  bliss:     { lids: 0,   arch: 1, browY: .5, browTilt: .2, mouthW: .20, smile: .17, open: 0, smirk: 0, cheek: 1.2, ear: .4 },
  grumpy:    { lids: .62, slant: .22, browY: -.3, browTilt: -.42, mouthW: .20, smile: -.13, smirk: 0, cheek: .4, lean: .04, armL: -.2, armR: -.2, ear: .2 },
  sleepy2:   { lids: .55, slant: -.14, browY: 0, browTilt: .3, mouthW: .14, smile: .08, smirk: 0, cheek: .8, tilt: .08, ear: .1 },
  sleeping:  { lids: 0,   arch: -.1, browY: -.1, browTilt: .22, mouthW: .10, smile: .03, open: .06, round: 1, smirk: 0, cheek: .9, ear: -.5 },
  /* resting faces for the side characters */
  nervous:   { lids: 1,   slant: -.10, pupil: .88, browY: .5, browTilt: .5, mouthW: .17, smile: .02, open: .04, round: .2, smirk: -.10, cheek: .6, lean: .05, tilt: .06, armL: -.18, armR: -.10, armLf: -.45, armRf: -.45, ear: .2 },
  cheery:    { lids: 1,   pupil: 1.06, browY: .6, browTilt: .16, mouthW: .30, smile: .14, open: .26, tongue: 1, smirk: .04, cheek: 1, armL: .22, armR: .22, ear: .8, bob: .45 },
  amazed:    { lids: 1,   pupil: .84, browY: 1.2, browTilt: .14, mouthW: .11, smile: 0, open: .20, round: 1, smirk: 0, cheek: .7, armL: .25, armR: .25, ear: .8 },
  sassy:     { lids: .74, slant: .10, browY: .1, browTilt: -.05, browLift: .9, mouthW: .20, smile: .14, smirk: .22, cheek: .7, tilt: .10, twist: -.08, ear: .7 },
  smug:      { lids: .76, slant: .04, browY: .2, browTilt: -.10, browLift: .8, mouthW: .25, smile: .13, smirk: .24, cheek: .7, lean: -.10, tilt: -.06, armL: .06, armR: .06, armLf: .4, armRf: .4, ear: .8 },
  calm:      { lids: .72, slant: -.06, browY: .2, browTilt: .18, mouthW: .18, smile: .17, smirk: 0, cheek: .9, tilt: .05, armL: -.16, armR: -.16, armLf: -.5, armRf: -.5, ear: .6 },
  sleepy:    { lids: .10, browY: -.1, browTilt: .3, mouthW: .10, smile: .05, open: .08, round: 1, smirk: 0, lean: .10, tilt: .20, armL: -.34, armR: -.34, ear: -.4, sink: .3 }
};
const REACTIONS = { 'voice:loud': 'excited', 'voice:start': 'listening', 'quiet': 'listening', 'rest': null,
  'ouch': 'hurt', 'worn-out': 'tired', 'wow': 'surprised', 'boo': 'scared', 'well-done': 'proud', 'sad-news': 'sad', 'hmm': 'curious', 'bedtime': 'sleepy' };

/* ---------- small helpers ---------- */
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const rand = (a, b) => a + Math.random() * (b - a);
function seeded(s) { return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const lin = hex => new THREE.Color(hex).convertSRGBToLinear();
const calmQuery = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

/* closed surface with no seam: fn(angle, 0..1) -> [x, y, z] */
function blob(nu, nv, fn) {
  const pos = [], idx = [];
  pos.push(...fn(0, 0));
  for (let j = 1; j < nv; j++) for (let i = 0; i < nu; i++) pos.push(...fn(i / nu * Math.PI * 2, j / nv));
  pos.push(...fn(0, 1));
  const last = 1 + (nv - 1) * nu, at = (i, j) => 1 + (j - 1) * nu + (i % nu);
  for (let i = 0; i < nu; i++) {
    idx.push(0, at(i + 1, 1), at(i, 1));
    for (let j = 1; j < nv - 1; j++) idx.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
    idx.push(last, at(i, nv - 1), at(i + 1, nv - 1));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  /* make sure it faces outwards whichever way fn was drawn */
  let vol = 0; const c = [0, 1, 2].map(k => { let t = 0; for (let i = k; i < pos.length; i += 3) t += pos[i]; return t / (pos.length / 3); });
  for (let i = 0; i < idx.length; i += 3) { const [p, q, r] = [0, 1, 2].map(n => [0, 1, 2].map(k => pos[idx[i + n] * 3 + k] - c[k])); vol += p[0] * (q[1] * r[2] - q[2] * r[1]) + p[1] * (q[2] * r[0] - q[0] * r[2]) + p[2] * (q[0] * r[1] - q[1] * r[0]); }
  if (vol < 0) for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = t; }
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/* one geometry out of several, each with one colour (or a colour per vertex) */
function merge(parts) {
  const pos = [], nor = [], col = [], idx = [];
  for (const [g, c] of parts) {
    const base = pos.length / 3, p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i));
      const k = typeof c === 'function' ? c(p.getX(i), p.getY(i), p.getZ(i)) : c;
      col.push(k.r, k.g, k.b);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(base + g.index.getX(i));
    else for (let i = 0; i < p.count; i++) idx.push(base + i);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  out.setIndex(idx);
  return out;
}
/* ---------- one-piece sculpting ----------
   The whole body is one soft skin. Each part below is a rounded volume, the
   volumes melt into each other like clay, and the result is turned into a single
   mesh with bones inside. That is why no joins or separate shapes show. */
const melt = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const egg = (x, y, z, c, r) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], k0 = Math.hypot(a, b, d), k1 = Math.hypot(a / r[0], b / r[1], d / r[2]); return k1 < 1e-6 ? -Math.min(...r) : k0 * (k0 - 1) / k1; };
const limb = (x, y, z, a, b, ra, rb) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz), 0, 1); return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - lerp(ra, rb, h); };

const starShape = (R, r) => { const p = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, q = i % 2 ? r : R; p[i ? 'lineTo' : 'moveTo'](Math.sin(a) * q, Math.cos(a) * q); } return new THREE.ExtrudeGeometry(p, { depth: R * .16, bevelEnabled: true, bevelSize: R * .14, bevelThickness: R * .14, bevelSegments: 2, curveSegments: 4 }); };
const ROCKS = Array.from({ length: 22 }, (_, i) => { const y = 1 - (i + .5) / 11, q = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * q, y, Math.sin(a) * q]; });
/* a boulder: a ball with flat faces cut into it */
const rock = (x, y, z, c, r, round, seed) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2]; let m = -9; for (let i = 0; i < 22; i++) { const n = ROCKS[i], h = .86 + .14 * Math.abs(Math.sin(i * 12.9 + seed * 7.7)), v = a * n[0] + b * n[1] + d * n[2] - h; m = m < -8 ? v : -melt(-m, -v, .10); } return m * Math.min(...r); };
/* The shapes. x is mirrored, so one arm, leg and ear describe both. */
const SHAPES = {
  buddy: {
    neck: 1.06, hip: .42, shoulder: [.33, .93, .02], ear: [.40, 2.16, -.04], leg: [.20, .42, 0], min: [-1.35, -.06, -.85], max: [1.35, 3.05, 1.02],
    head(x, y, z, rx) {
      let d = egg(x, y, z, [0, 1.76, 0], [.87, .66, .74]);
      d = melt(d, egg(x, y, z, [.40, 1.53, .10], [.50, .40, .54]), .30);          // mochi cheeks
      d = melt(d, egg(x, y, z, [0, 1.43, .50], [.24, .15, .22]), .22);            // the smallest hint of a muzzle
      d = melt(d, limb(x, y, z, [.78, 1.50, 0], [1.03, 1.40, -.02], .15, .062), .14); // cheek fluff
      d = melt(d, limb(x, y, z, [.74, 1.40, 0], [.92, 1.225, -.02], .14, .060), .13);
      const curl = melt(limb(rx, y, z, [-.05, 2.28, .10], [-.02, 2.52, .20], .17, .115), limb(rx, y, z, [-.02, 2.52, .20], [.17, 2.60, .25], .115, .058), .10);
      d = melt(d, curl, .14);                                                     // one soft curl of hair
      return d;
    },
    ears(x, y, z) {
      const s = .50, c = Math.cos(s), n = Math.sin(s), ox = x - .40, oy = y - 2.12, u = ox * c - oy * n, v = ox * n + oy * c, w = z + .05 - .10 * v * v;
      return melt(egg(u, v, w, [0, .42, 0], [.245, .46, .125]), limb(u, v, w, [0, .55, 0], [.01, .90, 0], .15, .070), .16);
    },
    torso(x, y, z) { let d = egg(x, y, z, [0, .70, .02], [.46, .40, .40]); d = melt(d, egg(x, y, z, [0, .98, 0], [.33, .26, .28]), .16); return melt(d, egg(x, y, z, [0, .62, -.42], [.15, .15, .16]), .08); },
    arms(x, y, z) { return melt(limb(x, y, z, [.30, .95, .02], [.66, .72, .08], .115, .135), egg(x, y, z, [.70, .69, .09], [.155, .15, .145]), .08); },
    legs(x, y, z) { const d = melt(limb(x, y, z, [.20, .46, 0], [.23, .22, .01], .175, .175), egg(x, y, z, [.245, .13, .09], [.205, .155, .285]), .10); return Math.max(d, .012 - y); },
    cheek: [.555, 1.375, .135, .085],
    face: { eyes: [[.365, 1.565], [-.365, 1.565]], eyeSize: .232, mouthY: 1.335, mouthSize: .42, nose: 1, brow: [.345, 1.895, .082] },
    paint: `        /* pale face, dipping between the brows */
        float dip = 0.10 * exp(-ax * ax * 60.0);
        float fm = sup(vec2(ax / 0.665, (o.y - 1.485 + dip * step(1.485, o.y)) / 0.335), 2.5);
        float face = front * (1.0 - smoothstep(0.965, 1.02, fm)) * step(1.08, o.y);
        /* tummy */
        float tm = sup(vec2(ax / 0.285, (o.y - 0.70) / 0.31), 2.2), tum = front * (1.0 - smoothstep(0.95, 1.03, tm));
        /* cheek fluff tips */
        float fl = 1.0 - smoothstep(0.86, 1.12, length((vec2(ax, o.y) - vec2(1.06, 1.32)) / vec2(0.19, 0.23)));
        /* ears: soft inside, coral tips */
        vec2 e = vec2(ax - 0.40, o.y - 2.12); e = vec2(e.x * 0.8776 - e.y * 0.4794, e.x * 0.4794 + e.y * 0.8776);
        float ear = step(2.18, o.y) * smoothstep(0.10, 0.22, e.y);
        float inner = ear * smoothstep(-0.03, 0.02, o.z + 0.05 - 0.10 * e.y * e.y) * (1.0 - smoothstep(0.80, 1.06, length(vec2(e.x / 0.150, (e.y - 0.42) / 0.40))));
        float tip = ear * smoothstep(0.62, 0.84, e.y);
        /* boots with a pale sole */
        float boot = 1.0 - smoothstep(0.292, 0.304, o.y), sole = 1.0 - smoothstep(0.056, 0.066, o.y);
        c = mix(c, c_belly, max(max(face, tum), fl));
        c = mix(c, c_earInner, inner); c = mix(c, c_accent, tip);
        c = mix(c, c_accent, boot); c = mix(c, c_belly, sole);
`
  },
  juniper: {
    neck: 1.24, hip: .62, shoulder: [.25, 1.08, 0], ear: [.50, 2.14, -.06], leg: [.15, .50, 0], min: [-1.12, -.06, -.80], max: [1.12, 2.72, .86], wide: .85,
    k: { arm: .06, leg: .03, ear: .07, neck: .05, earFrom: 1.6 },
    head(x, y, z) {
      let d = melt(egg(x, y, z, [0, 1.84, 0], [.60, .53, .56]), egg(x, y, z, [0, 1.60, .08], [.44, .31, .43]), .20);
      d = melt(d, limb(x, y, z, [0, 1.15, 0], [0, 1.45, 0], .105, .12), .04);
      const bob = melt(egg(x, y, z, [0, 1.93, -.09], [.665, .57, .60]), egg(x, y, z, [.26, 1.52, -.26], [.36, .38, .27]), .16);
      d = melt(d, bob, .03);
      return melt(d, limb(x, y, z, [.03, 2.27, .40], [.53, 1.83, .30], .17, .085), .05);         // parted fringe
    },
    ears(x, y, z) { const b = Math.sin(x * 15) * Math.sin(y * 15 + 1) * Math.sin(z * 15 + .5); return (egg(x, y, z, [.63, 2.25, -.08], [.31, .31, .29]) - .030 * b) * .85; }, // two curly puffs
    torso(x, y, z) { const r = lerp(.56, .215, smooth(.36, 1.0, y)) + .014 * Math.cos(Math.atan2(x, z) * 9) * (1 - smooth(.36, .8, y)), side = (Math.hypot(x, z * 1.08) - r) * .78, cut = Math.max(.40 - y, y - 1.17); return -melt(-side, -cut, .08); },
    arms(x, y, z) { return melt(melt(limb(x, y, z, [.25, 1.06, 0], [.54, .80, .06], .075, .072), egg(x, y, z, [.585, .755, .07], [.098, .10, .09]), .05), egg(x, y, z, [.29, 1.05, 0], [.165, .135, .15]), .03); },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.15, .60, 0], [.165, .16, 0], .095, .105), egg(x, y, z, [.175, .11, .07], [.135, .12, .205]), .07), .012 - y); },
    cheek: [.335, 1.60, .10, .065],
    face: { eyes: [[.225, 1.745], [-.225, 1.745]], eyeSize: .168, mouthY: 1.555, mouthSize: .30, nose: .32, brow: [.225, 1.985, .066] },
    paint: `
        float hl = 2.135 - 0.62 * pow(ax, 0.92);                                       /* hairline under the fringe */
        float skin = smoothstep(0.02, 0.10, o.z) * (1.0 - smoothstep(hl - 0.012, hl + 0.012, o.y)) * (1.0 - smoothstep(0.475, 0.505, ax)) * step(1.10, o.y);
        c *= 0.92 + 0.13 * sin(o.x * 17.0 + sin(o.y * 9.0) * 1.6) * step(1.3, o.y);
        c = mix(c, c_belly, skin);
        float low = 1.0 - smoothstep(1.165, 1.18, o.y); c = mix(c, c_c5, low);
        float arm = low * step(0.66, o.y) * smoothstep(0.415, 0.43, ax); c = mix(c, c_belly, arm);
        float cuff = low * step(0.66, o.y) * smoothstep(0.375, 0.385, ax) * (1.0 - smoothstep(0.42, 0.43, ax)); c = mix(c, c_accent, cuff);
        c = mix(c, c_accent, low * smoothstep(0.875, 0.885, o.y) * (1.0 - smoothstep(0.93, 0.94, o.y)) * (1.0 - step(0.33, ax)));
        float hem = low * (1.0 - smoothstep(0.50, 0.51, o.y)) * smoothstep(0.37, 0.38, o.y); c = mix(c, c_accent, hem);
        c = mix(c, c_c6, 1.0 - smoothstep(0.37, 0.38, o.y)); c = mix(c, c_accent, 1.0 - smoothstep(0.045, 0.055, o.y));`,
    gear({ P, matte, onHead, onBody, add, tails }) {
      const gold = matte(P.accent, .35);
      /* a circlet with a chipped star */
      const ring = add(new THREE.TorusGeometry(.615, .026, 8, 40), gold, onHead); ring.position.set(0, 2.06, -.05); ring.rotation.x = Math.PI / 2 - .20; ring.scale.set(1, .96, 1);
      const star = add(starShape(.135, .070), gold, onHead); star.position.set(0, 2.20, .575); star.rotation.x = -.35;
      /* short travelling cape */
      const cape = new THREE.Group(); cape.position.set(0, 1.14, -.13); onBody.add(cape);
      const g = blob(26, 12, (a, t) => { const w = lerp(.20, .46, t), b = Math.sin(a), e = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(2 * t - 1), 10))); return [b * w * e, -.72 * t, -.10 * t - .10 * (1 - b * b) * lerp(.5, 1.2, t) + Math.cos(a) * .028 * e]; });
      add(g, matte('#54306B', .15), cape); tails.push({ g: cape, r: 0 });
    }
  },
  pocket: {
    neck: 1.02, hip: .45, shoulder: [.29, .90, 0], ear: [.64, 1.78, -.05], leg: [.16, .40, 0], min: [-1.20, -.06, -.80], max: [1.20, 2.55, .90], wide: .9,
    k: { arm: .06, leg: .05, ear: .05, neck: .03, earFrom: 1.4 },
    head(x, y, z) {
      const helm = melt(egg(x, y, z, [0, 1.70, 0], [.70, .62, .66]), egg(x, y, z, [0, 1.42, -.02], [.58, .34, .56]), .18), hole = egg(x, y, z, [0, 1.53, .62], [.47, .33, .34]);
      let d = -melt(-helm, hole, .05);                                                            // the helmet, with a window cut in it
      d = melt(d, egg(x, y, z, [0, 1.58, .06], [.54, .44, .50]), .02);
      return melt(d, limb(x, y, z, [0, 2.26, -.36], [0, 2.36, .22], .07, .055), .06);            // crest
    },
    ears(x, y, z) { const f = (px, py, l) => limb(x, y, z, [.62, 1.76, -.05], [px, py, -.16], .10, l); return melt(melt(f(1.04, 2.10, .055), f(1.06, 1.90, .05), .07), f(.98, 1.73, .045), .07); }, // little wings
    torso(x, y, z) { return melt(egg(x, y, z, [0, .72, 0], [.36, .37, .31]), egg(x, y, z, [0, .55, 0], [.36, .20, .32]), .10); },
    arms(x, y, z) { return melt(melt(egg(x, y, z, [.36, .91, 0], [.165, .145, .165]), limb(x, y, z, [.36, .88, 0], [.58, .66, .08], .09, .095), .04), egg(x, y, z, [.60, .62, .09], [.115, .115, .11]), .03); },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.16, .42, 0], [.18, .18, 0], .125, .13), egg(x, y, z, [.185, .12, .06], [.155, .13, .215]), .06), .012 - y); },
    cheek: [.315, 1.455, .095, .060],
    face: { eyes: [[.215, 1.585], [-.215, 1.585]], eyeSize: .155, mouthY: 1.405, mouthSize: .27, nose: .4, brow: [.21, 1.785, .06] },
    paint: `
        float win = length(vec2(ax / 0.445, (o.y - 1.53) / 0.315)), f = smoothstep(0.30, 0.36, o.z) * step(1.12, o.y);
        float inn = f * (1.0 - smoothstep(0.96, 1.0, win));
        c = mix(c, c_c6 * 0.96, f * (1.0 - smoothstep(1.17, 1.20, win)) * (1.0 - inn));
        c = mix(c, c_belly, inn);
        float fr2 = inn * smoothstep(1.735 - 0.10 * abs(sin(o.x * 11.0 + 0.6)), 1.75 - 0.10 * abs(sin(o.x * 11.0 + 0.6)), o.y); c = mix(c, c_c5, fr2);
        float fk = min(min(length(vec2(ax - 0.12, o.y - 1.47)), length(vec2(ax - 0.17, o.y - 1.445))), length(vec2(ax - 0.19, o.y - 1.485))); c = mix(c, c_c5, inn * 0.55 * (1.0 - smoothstep(0.009, 0.015, fk)));
        c = mix(c, c_accent, step(2.20, o.y) * (1.0 - smoothstep(0.075, 0.09, ax)));
        c = mix(c, c_c6, smoothstep(0.72, 0.77, ax) * step(1.45, o.y));
        float body = 1.0 - smoothstep(1.05, 1.07, o.y);
        float tab = body * smoothstep(0.0, 0.05, o.z) * (1.0 - smoothstep(0.215, 0.225, ax)) * step(0.40, o.y); c = mix(c, c_accent, tab);
        float st = length(vec2(o.x, o.y - 0.74)); float an = atan(o.x, o.y - 0.74); c = mix(c, c_c6, tab * (1.0 - smoothstep(0.0, 0.012, st - 0.085 - 0.035 * cos(an * 5.0))));
        c = mix(c, c_shade, body * smoothstep(0.455, 0.465, o.y) * (1.0 - smoothstep(0.515, 0.525, o.y)) * (1.0 - step(0.42, ax)));`
    , gear() {}
  },
  milo: { /* a tall, worried meerkat */
    neck: 1.78, hip: .74, shoulder: [.24, 1.60, .02], ear: [.44, 2.40, -.05], leg: [.15, .68, 0], min: [-.95, -.06, -1.02], max: [.95, 3.0, .90], wide: .72,
    k: { arm: .04, leg: .08, ear: .06, neck: .10, earFrom: 1.9 },
    head(x, y, z, rx) { let d = melt(egg(x, y, z, [0, 2.32, 0], [.52, .49, .47]), egg(x, y, z, [.20, 2.12, .10], [.32, .27, .36]), .20); d = melt(d, egg(x, y, z, [0, 2.06, .42], [.17, .125, .17]), .14); d = melt(d, limb(rx, y, z, [0, 2.76, .04], [.06, 2.92, .12], .08, .062), .10); return melt(d, limb(rx, y, z, [-.10, 2.74, .02], [-.16, 2.85, .08], .065, .055), .08); },
    ears(x, y, z) { return egg(x, y, z, [.53, 2.42, -.06], [.165, .175, .09]); },
    torso(x, y, z) { let d = melt(egg(x, y, z, [0, 1.00, .02], [.345, .42, .31]), egg(x, y, z, [0, 1.48, 0], [.265, .42, .235]), .20); d = melt(d, limb(x, y, z, [0, .80, -.26], [0, .50, -.68], .085, .07), .09); return melt(d, limb(x, y, z, [0, .50, -.68], [0, .62, -.88], .07, .075), .05); },
    arms(x, y, z) { return melt(limb(x, y, z, [.23, 1.62, .02], [.53, 1.20, .12], .080, .078), egg(x, y, z, [.56, 1.13, .14], [.105, .115, .10]), .05); },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.155, .74, 0], [.17, .20, 0], .135, .115), egg(x, y, z, [.185, .11, .09], [.135, .115, .24]), .08), .012 - y); },
    cheek: [.335, 2.10, .085, .055],
    face: { eyes: [[.205, 2.275], [-.205, 2.275]], eyeSize: .142, mouthY: 1.985, mouthSize: .24, nose: 1.15, brow: [.21, 2.525, .062] },
    paint: `
        float pat = length(vec2((ax - 0.215) / 0.215, (o.y - 2.265 + ax * 0.12) / 0.225)); float hd = step(1.84, o.y);
        c = mix(c, c_belly, front * hd * (1.0 - smoothstep(0.92, 1.05, length(vec2(ax / 0.40, (o.y - 2.10) / 0.24)))));
        c = mix(c, c_c6, front * hd * (1.0 - smoothstep(0.90, 1.02, pat)));
        c = mix(c, c_c6, smoothstep(-0.03, 0.01, o.z) * step(0.48, ax) * step(2.2, o.y) * (1.0 - smoothstep(0.75, 1.05, length(vec2((ax - 0.535) / 0.10, (o.y - 2.42) / 0.11)))));
        float vest = step(o.y, 1.80) * smoothstep(0.905, 0.915, o.y) * (1.0 - smoothstep(0.285, 0.30, ax)); float vneck = smoothstep(0.0, 0.012, o.z - 0.05) * smoothstep(0.0, 0.012, o.y - 1.44 - ax * 1.9);
        c = mix(c, c_belly, vest * vneck); c = mix(c, c_accent, vest * (1.0 - vneck));
        float dia = smoothstep(0.0, 0.02, 0.066 - abs(mod(o.x + 0.10, 0.20) - 0.10) * 0.8 - abs(o.y - 1.22) * 0.62); c = mix(c, c_belly, vest * dia * front);
        c = mix(c, c_c5, vest * (1.0 - smoothstep(0.965, 0.975, o.y)));
        c = mix(c, c_c6, 1.0 - smoothstep(0.12, 0.18, length(o - vec3(0.0, 0.64, -0.90))));`,
    gear({ P, matte, front, onHead, onBody, add }) {
      const fr = matte(P.c5, .15); for (const s of [1, -1]) { const x = .215 * s, r = add(new THREE.TorusGeometry(.198, .020, 10, 36), fr, onHead, false); r.position.set(x, 2.275, front(x, 2.275) + .055); r.rotation.y = .22 * s; const a = add(new THREE.CylinderGeometry(.015, .015, .40, 8).rotateX(Math.PI / 2), fr, onHead, false); a.position.set(.455 * s, 2.31, .20); a.rotation.y = -.16 * s; }
      const b = add(new THREE.TorusGeometry(.045, .016, 8, 16, Math.PI), fr, onHead, false); b.position.set(0, 2.285, front(0, 2.285) + .045);
      const bow = matte(P.c5, .15); for (const s of [1, -1]) { const w = add(new THREE.SphereGeometry(1, 14, 10), bow, onBody); w.position.set(.085 * s, 1.745, .285); w.scale.set(.095, .062, .045); w.rotation.z = .25 * s; } add(new THREE.SphereGeometry(.036, 12, 10), bow, onBody).position.set(0, 1.745, .315);
    }
  },
  ruby: { /* a round hamster who never sits still */
    neck: .86, hip: .42, shoulder: [.52, .82, .10], ear: [.44, 1.98, -.05], leg: [.24, .36, 0], min: [-1.18, -.06, -1.0], max: [1.18, 2.62, 1.05], wide: 1.1,
    k: { arm: .10, leg: .10, ear: .08, neck: .26, earFrom: 1.6 },
    head(x, y, z, rx) { let d = melt(egg(x, y, z, [0, 1.42, 0], [.80, .68, .72]), egg(x, y, z, [.42, 1.20, .14], [.46, .38, .50]), .24); d = melt(d, egg(x, y, z, [0, 1.17, .62], [.20, .13, .16]), .16); d = melt(d, limb(rx, y, z, [-.10, 2.02, .22], [.10, 2.24, .30], .13, .12), .12); return melt(d, limb(rx, y, z, [.10, 2.24, .30], [.28, 2.12, .38], .11, .06), .08); },
    ears(x, y, z) { return egg(x, y, z, [.52, 2.06, -.06], [.20, .205, .10]); },
    torso(x, y, z) { return melt(egg(x, y, z, [0, .72, 0], [.66, .48, .58]), egg(x, y, z, [0, .55, -.58], [.12, .12, .12]), .08); },
    arms(x, y, z) { return melt(limb(x, y, z, [.52, .84, .10], [.84, .66, .20], .12, .115), egg(x, y, z, [.87, .64, .21], [.13, .12, .12]), .06); },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.25, .38, 0], [.28, .18, 0], .15, .15), egg(x, y, z, [.29, .11, .10], [.18, .125, .25]), .08), .012 - y); },
    cheek: [.52, 1.20, .15, .10],
    face: { eyes: [[.315, 1.475], [-.315, 1.475]], eyeSize: .205, mouthY: 1.075, mouthSize: .40, nose: .85, brow: [.31, 1.785, .078] },
    paint: `
        float fm = sup(vec2(ax / 0.70, (o.y - 1.27) / 0.31), 2.3); float lobe = length(vec2((ax - 0.31) / 0.27, (o.y - 1.47) / 0.29));
        c = mix(c, c_belly, front * step(0.90, o.y) * (1.0 - smoothstep(0.96, 1.03, min(fm, lobe))));
        c = mix(c, c_belly, front * step(o.y, 1.0) * (1.0 - smoothstep(0.94, 1.03, sup(vec2(ax / 0.40, (o.y - 0.62) / 0.30), 2.2))));
        c = mix(c, c_earInner, smoothstep(-0.02, 0.02, o.z) * step(1.85, o.y) * (1.0 - smoothstep(0.75, 1.05, length(vec2((ax - 0.53) / 0.125, (o.y - 2.06) / 0.13)))));
        c = mix(c, c_belly, 1.0 - smoothstep(0.15, 0.20, o.y)); c = mix(c, c_belly, smoothstep(0.80, 0.85, ax) * step(o.y, 0.85));`,
    gear({ P, matte, onHead, add, parts }) {
      const a = matte(P.accent, .2), w = matte('#FFFFFF', .12), d = matte(P.dark, .1), ph = new THREE.Group(); onHead.add(ph); parts.phones = ph; const band = add(new THREE.TorusGeometry(.93, .062, 12, 48, Math.PI * .92), a, ph); band.position.set(0, 1.36, -.06); band.rotation.z = Math.PI * .04; band.scale.set(1, .98, 1.5);
      for (const s of [1, -1]) { const c = add(new THREE.CylinderGeometry(.27, .29, .17, 32).rotateZ(Math.PI / 2), a, ph); c.position.set(.965 * s, 1.36, -.04); const p = add(new THREE.CylinderGeometry(.18, .18, .19, 28).rotateZ(Math.PI / 2), w, ph, false); p.position.set(.985 * s, 1.36, -.04); const k = add(new THREE.CylinderGeometry(.24, .24, .10, 28).rotateZ(Math.PI / 2), d, ph, false); k.position.set(.86 * s, 1.36, -.04); }
    }
  },
  finn: { /* a goldfish who finds everything amazing */
    neck: 1.0, hip: .50, shoulder: [.58, .92, .08], ear: [.62, 1.36, -.14], leg: [.18, .36, 0], min: [-1.20, -.06, -1.42], max: [1.20, 2.50, 1.05], wide: .95,
    k: { arm: .06, leg: .08, ear: .05, neck: .30, earFrom: .9 },
    head(x, y, z) { let d = melt(egg(x, y, z, [0, 1.36, 0], [.66, .62, .64]), egg(x, y, z, [.36, 1.62, .34], [.315, .325, .27]), .10); d = melt(d, egg(x, y, z, [0, 1.16, .58], [.135, .105, .10]), .10); const f = egg(x, y, z, [0, 2.02, -.10], [.075, .34, .36]) + .016 * Math.sin(Math.atan2(z + .10, y - 1.72) * 13); return melt(d, f, .10); },
    ears(x, y, z) { const a = Math.atan2(y - 1.30, x - .60); return egg(x, y, z, [.80, 1.36, -.16], [.245, .28, .062]) + .015 * Math.sin(a * 11); },
    torso(x, y, z) { let d = egg(x, y, z, [0, .84, 0], [.56, .52, .56]); d = melt(d, limb(x, y, z, [0, .80, -.45], [0, .84, -.80], .20, .10), .14); const t = Math.min(egg(x, y, z, [0, 1.10, -1.05], [.055, .30, .24]), egg(x, y, z, [0, .62, -1.05], [.055, .28, .22])); return melt(d, t, .10); },
    arms(x, y, z) { return melt(limb(x, y, z, [.52, .90, .08], [.74, .74, .14], .085, .07), egg(x, y, z, [.86, .66, .16], [.17, .115, .065]), .06); },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.19, .40, 0], [.21, .16, 0], .105, .095), egg(x, y, z, [.225, .075, .14], [.175, .075, .27]), .06), .012 - y); },
    cheek: [.47, 1.26, .11, .07],
    face: { eyes: [[.375, 1.625], [-.375, 1.625]], eyeSize: .262, mouthY: 1.16, mouthSize: .34, nose: 0, brow: [.37, 1.885, .062] },
    paint: `
        float bl = front * (1.0 - smoothstep(0.94, 1.04, sup(vec2(ax / 0.44, (o.y - 0.74) / 0.33), 2.2))); c = mix(c, c_belly, bl);
        vec2 g = vec2(atan(o.x, o.z) * 3.6, o.y * 6.2); g.x += 0.5 * mod(floor(g.y), 2.0); vec2 q = fract(g) - vec2(0.5, 0.95); float sc = smoothstep(0.42, 0.50, length(q)) * (1.0 - smoothstep(0.52, 0.60, length(q)));
        c = mix(c, c_c5, sc * 0.55 * (1.0 - bl) * step(o.y, 1.42) * (1.0 - smoothstep(0.55, 0.62, ax) * step(o.y, 0.82)) * smoothstep(-0.66, -0.50, o.z));
        float fin = max(max(smoothstep(1.90, 2.04, o.y), smoothstep(0.66, 0.80, ax)), 1.0 - smoothstep(-0.96, -0.80, o.z)); c = mix(c, c_accent, fin);
        c = mix(c, c_accent, 1.0 - smoothstep(0.17, 0.24, o.y)); c = mix(c, c_c5, front * step(1.0, o.y) * (1.0 - smoothstep(0.90, 1.08, length(vec2(ax / 0.125, (o.y - 1.16) / 0.09)))) * 0.45);`,
    gear() {}
  },
  lola: { /* a cat who runs her shop from a tin */
    neck: 1.12, hip: .30, shoulder: [.33, 1.02, .14], ear: [.40, 2.02, -.02], leg: [.1, .2, 0], min: [-1.05, .10, -1.12], max: [1.05, 2.62, .95], wide: .92,
    k: { arm: .06, leg: .01, ear: .10, neck: .09, earFrom: 1.7 },
    head(x, y, z) { let d = melt(egg(x, y, z, [0, 1.70, 0], [.68, .50, .55]), egg(x, y, z, [.36, 1.54, .08], [.36, .28, .40]), .20); d = melt(d, egg(x, y, z, [0, 1.50, .44], [.18, .11, .15]), .14); return melt(d, limb(x, y, z, [.62, 1.54, .10], [.84, 1.48, .06], .10, .045), .10); },
    ears(x, y, z) { return limb(x, y, (z + .02) * 1.7, [.42, 1.98, 0], [.56, 2.36, 0], .215, .055) * .8; },
    torso(x, y, z) { let d = egg(x, y, z, [0, .82, 0], [.42, .44, .40]); d = melt(d, limb(x, y, z, [0, .90, -.40], [0, 1.02, -.80], .10, .095), .08); return melt(d, limb(x, y, z, [0, 1.02, -.80], [0, 1.52, -.86], .095, .10), .08); },
    arms(x, y, z) { return melt(limb(x, y, z, [.30, 1.02, .16], [.40, 1.05, .52], .10, .105), egg(x, y, z, [.41, 1.02, .60], [.125, .105, .13]), .05); },
    legs() { return 9; },
    cheek: [.44, 1.485, .11, .065],
    face: { eyes: [[.29, 1.69], [-.29, 1.69]], eyeSize: .182, mouthY: 1.445, mouthSize: .32, nose: .7, brow: [.29, 1.965, .072] },
    paint: `
        float mz = length(vec2(ax / 0.30, (o.y - 1.455) / 0.145)); float bz = length(vec2(ax / (0.05 + max(0.0, 1.98 - o.y) * 0.20), 1.0)) + step(2.02, o.y);
        c = mix(c, c_belly, front * step(1.2, o.y) * (1.0 - smoothstep(0.94, 1.04, mz)));
        c = mix(c, c_belly, front * step(1.44, o.y) * (1.0 - smoothstep(0.035, 0.050, ax - max(0.0, 1.72 - o.y) * 0.35)) * (1.0 - smoothstep(1.86, 1.93, o.y)));
        c = mix(c, c_belly, front * step(o.y, 1.24) * (1.0 - smoothstep(0.16, 0.19, ax)) * step(0.6, o.y));
        c = mix(c, c_belly, smoothstep(0.46, 0.50, o.z) * step(o.y, 1.22)); c = mix(c, c_belly, smoothstep(1.42, 1.48, o.y) * (1.0 - smoothstep(-0.74, -0.66, o.z)));
        vec2 e = vec2(ax - 0.42, o.y - 1.98); c = mix(c, c_earInner, smoothstep(0.02, 0.06, o.z) * step(2.0, o.y) * (1.0 - smoothstep(0.055, 0.085, abs(e.x - e.y * 0.37))) * (1.0 - smoothstep(0.24, 0.32, e.y)) * step(1.2, o.y));`,
    gear({ P, matte, onHead, onBody, add }) {
      const tin = new THREE.MeshStandardMaterial({ color: lin('#DDE3F0'), roughness: .32, metalness: .15, emissive: lin('#DDE3F0'), emissiveIntensity: .12 }), lab = matte(P.accent, .12), gold = matte('#FFC94D', .25), cream = matte('#FFF3D6', .1);
      const L = pts => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), 40); add(L([[0, .03], [.60, .03], [.655, .05], [.665, .09], [.63, .13], [.63, .86], [.665, .90], [.665, .945], [.63, .97], [.585, .95], [.575, .82], [0, .80]]), tin, onBody); add(L([[.636, .20], [.645, .22], [.645, .77], [.636, .79]]), lab, onBody, false); for (const y of [.27, .72]) add(L([[.644, y - .018], [.652, y], [.644, y + .018]]), cream, onBody, false);
      const s = add(starShape(.135, .072), gold, onBody, false); s.position.set(0, .495, .645); const lid = add(L([[0, .025], [.56, .025], [.60, .0], [.60, -.03], [0, -.02]]), tin, onBody); lid.position.set(-.10, 1.18, -.78); lid.rotation.set(1.28, 0, .10); lid.scale.setScalar(.86);
      const c = add(new THREE.TorusGeometry(.345, .045, 10, 36).rotateX(Math.PI / 2), matte(P.accent, .15), onBody); c.position.set(0, 1.215, .02); const bell = add(new THREE.SphereGeometry(.075, 16, 12), gold, onBody); bell.position.set(0, 1.165, .385);
      for (const q of [1, -1]) for (const [y, r] of [[1.50, .06], [1.45, -.10]]) { const w = add(new THREE.CylinderGeometry(.007, .004, .30, 5).rotateZ(Math.PI / 2), cream, onHead, false); w.position.set(.72 * q, y, .43); w.rotation.set(0, -.55 * q, r * q); }
    }
  },
  max: { /* a little monster with a big hat and bigger stories */
    neck: 1.02, hip: .44, shoulder: [.36, .92, .02], ear: [.70, 1.62, 0], leg: [.20, .40, 0], min: [-1.18, -.06, -.90], max: [1.18, 2.50, 1.02], wide: .98,
    k: { arm: .09, leg: .09, ear: .06, neck: .10, earFrom: 1.2 },
    head(x, y, z) { let d = melt(egg(x, y, z, [0, 1.70, 0], [.70, .55, .60]), egg(x, y, z, [.30, 1.40, .12], [.46, .33, .48]), .24); return melt(d, egg(x, y, z, [0, 1.36, .50], [.26, .14, .16]), .14); },
    ears(x, y, z) { return melt(limb(x, y, z, [.70, 1.60, -.02], [.92, 1.70, -.06], .11, .078), limb(x, y, z, [.92, 1.70, -.06], [1.01, 1.83, -.08], .078, .062), .05); },
    torso(x, y, z) { return melt(melt(egg(x, y, z, [0, .72, .02], [.45, .38, .39]), egg(x, y, z, [0, 1.0, 0], [.34, .20, .29]), .14), limb(x, y, z, [0, .55, -.34], [0, .62, -.66], .09, .05), .07); },
    arms(x, y, z) { return melt(limb(x, y, z, [.36, .92, .02], [.68, .68, .08], .125, .13), egg(x, y, z, [.72, .64, .10], [.15, .145, .14]), .05); },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.20, .44, 0], [.22, .20, 0], .165, .16), egg(x, y, z, [.24, .125, .10], [.19, .14, .275]), .08), .012 - y); },
    cheek: [.48, 1.36, .12, .075],
    face: { eyes: [[.285, 1.575], [-.285, 1.575]], eyeSize: .188, mouthY: 1.265, mouthSize: .42, nose: .9, brow: [.285, 1.80, .105] },
    paint: `
        c = mix(c, c_belly, front * step(1.10, o.y) * (1.0 - smoothstep(0.96, 1.03, sup(vec2(ax / 0.56, (o.y - 1.33) / 0.215), 2.3))));
        float fk = min(length(vec2(ax - 0.36, o.y - 1.37)), min(length(vec2(ax - 0.42, o.y - 1.33)), length(vec2(ax - 0.41, o.y - 1.41)))); c = mix(c, c_shade * 0.8, front * 0.6 * (1.0 - smoothstep(0.012, 0.020, fk)));
        float jk = step(o.y, 1.12) * smoothstep(0.44, 0.45, o.y) * (1.0 - smoothstep(0.585, 0.60, ax)); float open = front * (1.0 - smoothstep(0.0, 0.012, ax - 0.075 - max(0.0, o.y - 0.62) * 0.26));
        c = mix(c, c_c5, jk); c = mix(c, c_belly, jk * open); c = mix(c, c_c6, jk * (1.0 - smoothstep(0.50, 0.51, o.y)) * (1.0 - open)); c = mix(c, c_c6, step(o.y, 1.0) * smoothstep(0.545, 0.55, ax) * (1.0 - smoothstep(0.585, 0.60, ax)));
        c = mix(c, c_c6, smoothstep(0.86, 0.94, ax) * step(1.4, o.y)); c = mix(c, c_c5, 1.0 - smoothstep(0.255, 0.265, o.y)); c = mix(c, c_c6, 1.0 - smoothstep(0.055, 0.065, o.y));`,
    gear({ P, matte, onHead, add, front }) {
      const w = matte(P.accent, .10), d = matte(P.c5, .08), sp = matte('#FFF3D6', .15); const pts = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(a) * .735, Math.sin(a) * .54)); } const g = new THREE.LatheGeometry(pts, 56), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + .016 * Math.sin(a * 22); p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k); } g.computeVertexNormals(); const hat = new THREE.Group(); hat.position.set(0, 1.86, -.02); hat.rotation.x = -.10; hat.scale.set(1, 1, .90); onHead.add(hat); add(g, w, hat); const br = add(new THREE.TorusGeometry(.72, .088, 12, 48).rotateX(Math.PI / 2), d, hat); br.scale.y = 1.25;
      for (const [th, ph] of [[0, 0], [.95, .6], [.95, 1.95], [.95, 3.2], [.95, 4.45], [.95, 5.7], [.55, 1.27], [.55, 3.4], [.55, 5.4]]) { const n = new THREE.Vector3(Math.sin(th) * Math.sin(ph), Math.cos(th), Math.sin(th) * Math.cos(ph)), c = add(new THREE.ConeGeometry(.085, .27, 12), sp, hat); c.position.set(n.x * .80, n.y * .62, n.z * .80); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); }
      const f = add(new THREE.ConeGeometry(.032, .075, 10).rotateX(Math.PI), matte('#FFFFFF', .15), onHead, false); f.position.set(.115, 1.235, front(.115, 1.235) + .012);
    }
  },
  ivy: { /* a garden spirit who coaches speakers */
    neck: 1.20, hip: .50, shoulder: [.23, 1.02, .02], ear: [.05, 2.44, 0], leg: [.14, .36, 0], min: [-1.0, -.06, -.80], max: [1.0, 3.10, .95], wide: .86,
    k: { arm: .06, leg: .03, ear: .04, neck: .07, earFrom: 2.2 },
    head(x, y, z) { let d = melt(egg(x, y, z, [0, 1.76, 0], [.66, .54, .56]), egg(x, y, z, [.26, 1.58, .08], [.42, .33, .44]), .22); d = melt(d, limb(x, y, z, [0, 2.12, 0], [0, 2.32, .0], .22, .07), .16); d = melt(d, limb(x, y, z, [0, 1.06, 0], [0, 1.40, 0], .12, .15), .06); return melt(d, limb(x, y, z, [0, 2.30, 0], [0, 2.52, .02], .048, .042), .05); },
    ears(x, y, z) { const s = 1.08, c = Math.cos(s), n = Math.sin(s), ox = x - .02, oy = y - 2.50, u = ox * c - oy * n, v = ox * n + oy * c, w = z - .02 + .16 * (v - .30) * (v - .30); return melt(egg(u, v, w, [0, .30, 0], [.175, .31, .080]), limb(u, v, w, [0, .40, 0], [.015, .62, 0], .085, .060), .09); },
    torso(x, y, z) { const r = lerp(.52, .20, smooth(.16, .98, y)) + .012 * Math.cos(Math.atan2(x, z) * 7) * (1 - smooth(.2, .7, y)), side = (Math.hypot(x, z * 1.06) - r) * .80, cut = Math.max(.17 - y, y - 1.12); return -melt(-side, -cut, .09); },
    arms(x, y, z) { return melt(limb(x, y, z, [.22, 1.00, .03], [.52, .72, .14], .10, .125), egg(x, y, z, [.565, .665, .17], [.095, .095, .09]), .03); },
    legs(x, y, z) { return Math.max(egg(x, y, z, [.17, .10, .14], [.14, .10, .22]), .012 - y); },
    cheek: [.43, 1.535, .11, .068],
    face: { eyes: [[.265, 1.70], [-.265, 1.70]], eyeSize: .172, mouthY: 1.47, mouthSize: .30, nose: .28, brow: [.265, 1.945, .066] },
    paint: `
        c = mix(c, c_belly, front * step(1.25, o.y) * (1.0 - smoothstep(0.92, 1.06, sup(vec2(ax / 0.52, (o.y - 1.60) / 0.29), 2.2))) * 0.85);
        c = mix(c, c_accent, smoothstep(2.20, 2.40, o.y)); float v = abs((ax - 0.02) * 0.4713 - (o.y - 2.50) * 0.8820); c = mix(c, c_c6, step(2.42, o.y) * step(0.08, ax) * (1.0 - smoothstep(0.008, 0.018, v)) * 0.7);
        float robe = 1.0 - smoothstep(1.15, 1.165, o.y); c = mix(c, c_c5, robe);
        float shawl = robe * smoothstep(0.0, 0.012, o.y - 0.865 - 0.045 * abs(sin(atan(o.x, o.z) * 4.0))) * (1.0 - smoothstep(0.40, 0.44, ax) * step(o.y, 0.80)); c = mix(c, c_accent, shawl);
        c = mix(c, c_belly, robe * (1.0 - smoothstep(0.235, 0.245, o.y)) * smoothstep(0.17, 0.18, o.y));
        c = mix(c, diffuse, robe * step(0.55, o.y) * (1.0 - smoothstep(0.105, 0.125, length((o - vec3(sign(o.x) * 0.575, 0.655, 0.18)) * vec3(1.0, 1.0, 1.0))))); c = mix(c, diffuse, 1.0 - smoothstep(0.155, 0.165, o.y));`,
    gear({ P, matte, onBody, add, front }) { const g = matte('#FFC94D', .3), b = add(new THREE.SphereGeometry(.052, 14, 12), g, onBody); b.position.set(0, .97, .315); }
  },
  ori: { /* Buddy's bird: round and soft, with wings and crest folded like paper */
    neck: .40, hip: .24, shoulder: [.36, .60, -.02], ear: [.04, .98, 0], leg: [.13, .16, 0], min: [-.98, -.05, -.92], max: [.98, 1.42, .72], cell: .046, wide: .55, hand: [.78, .50, -.06], belly: [0, .40, .28, .30],
    k: { arm: .06, leg: .04, ear: .05, neck: .28, earFrom: .8 },
    head(x, y, z) { return egg(x, y, z, [0, .66, 0], [.455, .42, .41]); },
    ears(x, y, z) { return melt(limb(x, y, z, [.02, 1.02, .04], [.10, 1.27, -.06], .062, .030), limb(x, y, z, [.06, .99, -.05], [.23, 1.17, -.16], .055, .028), .04); },
    torso(x, y, z) { let d = egg(x, y, z, [0, .42, -.03], [.40, .33, .40]); return melt(d, melt(limb(x, y, z, [0, .46, -.34], [.05, .62, -.74], .085, .040), limb(x, y, z, [.02, .44, -.34], [.16, .50, -.70], .07, .035), .05), .09); },
    arms(x, y, z) { const u = clamp((x - .34) / .50, 0, 1), top = .72 - .10 * u, low = lerp(.42, .60, u), my = (top + low) / 2, h = Math.max(.02, (top - low) / 2); return Math.max(Math.abs(y - my) - h, Math.abs(z + .05 + .08 * u) - lerp(.062, .034, u), .32 - x, x - .84) * .72 - .022; },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.13, .18, 0], [.14, .05, .02], .036, .034), egg(x, y, z, [.15, .035, .07], [.075, .035, .10]), .03), .006 - y); },
    cheek: [.315, .585, .075, .048],
    face: { eyes: [[.195, .735], [-.195, .735]], eyeSize: .125, mouthY: .50, mouthSize: .05, nose: 0, brow: [.195, .905, .045], beak: true },
    paint: `
        c = mix(c, c_belly, front * (1.0 - smoothstep(0.92, 1.05, length(vec2(ax / 0.30, (o.y - 0.40) / 0.27)))));
        c = mix(c, c_belly, front * step(0.5, o.y) * (1.0 - smoothstep(0.90, 1.05, length(vec2((ax - 0.185) / 0.20, (o.y - 0.715) / 0.19)))));
        c = mix(c, c_accent, smoothstep(0.62, 0.70, ax)); c = mix(c, c_c5, smoothstep(0.50, 0.53, ax) * (1.0 - smoothstep(0.60, 0.63, ax)));
        c = mix(c, c_accent, smoothstep(1.10, 1.17, o.y)); c = mix(c, c_accent, 1.0 - smoothstep(0.105, 0.125, o.y)); c = mix(c, c_accent, 1.0 - smoothstep(-0.66, -0.56, o.z));`,
    gear({ P, matte, front, onHead, add, parts }) { const m = matte('#FF9A3D', .15), b = new THREE.Group(); b.position.set(0, .635, front(0, .62) - .02); onHead.add(b); const mk = s => { const g = new THREE.Group(); b.add(g); const c = add(new THREE.ConeGeometry(.078, .17, 20).rotateX(Math.PI / 2).translate(0, 0, .07), m, g, false); c.scale.set(1.15, s > 0 ? .85 : .55, 1); return g; }; parts.beakUp = mk(1); parts.beakLow = mk(-1); parts.beakLow.position.y = -.018; }
  },
  bao: { /* the baker */
    neck: 1.10, hip: .46, shoulder: [.48, .98, .02], ear: [.60, 1.92, 0], leg: [.25, .42, 0], min: [-1.25, -.06, -.90], max: [1.25, 2.45, 1.05], wide: 1.15, hand: [.86, .64, .14], belly: [0, .74, .34, .48],
    k: { arm: .10, leg: .09, ear: .07, neck: .08, earFrom: 1.0 },
    head(x, y, z) { let d = melt(egg(x, y, z, [0, 1.72, 0], [.70, .52, .58]), egg(x, y, z, [.32, 1.52, .10], [.46, .34, .48]), .24); return melt(d, egg(x, y, z, [0, 1.48, .47], [.285, .20, .20]), .14); },
    ears(x, y, z) { return melt(limb(x, y, z, [.56, 1.98, -.02], [.80, 1.78, -.02], .13, .15), egg(x, y, z, [.86, 1.53, -.01], [.155, .33, .20]), .12); },
    torso(x, y, z) { return melt(melt(egg(x, y, z, [0, .78, .02], [.60, .46, .51]), egg(x, y, z, [0, 1.06, 0], [.44, .20, .38]), .16), egg(x, y, z, [0, .66, -.54], [.13, .13, .13]), .08); },
    arms(x, y, z) { return melt(limb(x, y, z, [.48, .98, .02], [.82, .70, .12], .155, .15), egg(x, y, z, [.87, .63, .14], [.145, .14, .135]), .04); },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.25, .44, 0], [.27, .20, 0], .185, .18), egg(x, y, z, [.29, .12, .09], [.195, .135, .27]), .09), .012 - y); },
    cheek: [.50, 1.44, .13, .08],
    face: { eyes: [[.275, 1.72], [-.275, 1.72]], eyeSize: .150, mouthY: 1.375, mouthSize: .44, nose: 1.9, brow: [.27, 1.945, .085] },
    paint: `
        c = mix(c, c_belly, front * step(1.20, o.y) * (1.0 - smoothstep(0.94, 1.04, sup(vec2(ax / 0.54, (o.y - 1.50) / 0.25), 2.3))));
        c = mix(c, c_belly, front * step(1.5, o.y) * (1.0 - smoothstep(0.90, 1.05, length(vec2((ax - 0.27) / 0.20, (o.y - 1.71) / 0.21)))));
        c = mix(c, c_c6, smoothstep(0.70, 0.78, ax) * step(1.22, o.y));
        float bd = 1.0 - smoothstep(1.17, 1.185, o.y); float coat = bd * smoothstep(0.515, 0.525, o.y) * (1.0 - smoothstep(0.775, 0.785, ax + (0.70 - o.y) * 0.35));
        c = mix(c, c_c5, coat); float flap = coat * front * (1.0 - smoothstep(0.0, 0.010, abs(o.x + 0.20 - max(0.0, o.y - 0.80) * 0.30) - 0.006)); c = mix(c, c_shade, flap * 0.35);
        for (int i = 0; i < 3; i++) { float by = 0.66 + float(i) * 0.135; c = mix(c, c_accent, coat * front * (1.0 - smoothstep(0.028, 0.036, min(length(vec2(o.x + 0.10, o.y - by)), length(vec2(o.x - 0.10, o.y - by)))))); }
        c = mix(c, c_c6 * 0.62, bd * (1.0 - smoothstep(0.515, 0.525, o.y)) * (1.0 - step(0.60, ax))); c = mix(c, c_c5, 1.0 - smoothstep(0.055, 0.065, o.y));`,
    gear({ P, matte, onHead, onBody, add }) {
      const w = matte('#FFFFFF', .16), a = matte(P.accent, .15), h = new THREE.Group(); h.position.set(0, 2.13, -.02); h.rotation.x = -.06; onHead.add(h); add(new THREE.CylinderGeometry(.50, .47, .34, 40).translate(0, .12, 0), w, h);
      add(blob(48, 22, (u, v) => { const p = v * Math.PI, r = Math.pow(Math.sin(p), .75) * (.66 + .055 * Math.cos(u * 7) * Math.sin(p)); return [Math.sin(u) * r, .50 - Math.cos(p) * .29, Math.cos(u) * r]; }), w, h);
      const t = add(new THREE.TorusGeometry(.40, .075, 10, 36).rotateX(Math.PI / 2), a, onBody); t.position.set(0, 1.18, .03); t.scale.z = .96; for (const s of [1, -1]) { const k = add(new THREE.ConeGeometry(.10, .24, 14), a, onBody); k.position.set(.075 * s, 1.03, .46); k.rotation.set(.20, 0, .42 * s); k.scale.z = .5; }
    }
  },
  tot: { /* a toddler in a fruit suit */
    neck: .84, hip: .32, shoulder: [.38, .72, .04], ear: [.06, 1.62, 0], leg: [.18, .28, 0], min: [-.92, -.06, -.80], max: [.92, 2.12, .82], cell: .054, wide: .85, hand: [.70, .56, .12], belly: [0, .55, .30, .34],
    k: { arm: .06, leg: .06, ear: .05, neck: .30, earFrom: 1.3 },
    head(x, y, z) { let d = melt(egg(x, y, z, [0, 1.14, 0], [.60, .52, .54]), egg(x, y, z, [.24, 1.02, .08], [.38, .30, .40]), .20); return melt(d, limb(x, y, z, [0, 1.58, 0], [.03, 1.80, .02], .058, .048), .05); },
    ears(x, y, z) { const s = 1.22, c = Math.cos(s), n = Math.sin(s), ox = x - .03, oy = y - 1.64, u = ox * c - oy * n, v = ox * n + oy * c; const side = egg(u, v, z + .10 * v, [0, .24, 0], [.115, .27, .062]); const fr = Math.min(egg(x, y - .02 + .35 * Math.abs(z), z, [0, 1.63, .24], [.11, .06, .24]), egg(x, y - .02 + .35 * Math.abs(z), z, [0, 1.63, -.24], [.11, .06, .24])); return melt(side, fr, .06); },
    torso(x, y, z) { return egg(x, y, z, [0, .60, 0], [.45, .38, .42]); },
    arms(x, y, z) { return melt(limb(x, y, z, [.38, .74, .04], [.64, .59, .11], .098, .088), egg(x, y, z, [.70, .555, .12], [.098, .095, .09]), .03); },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.18, .32, 0], [.20, .14, 0], .115, .11), egg(x, y, z, [.21, .085, .07], [.13, .095, .185]), .06), .012 - y); },
    cheek: [.32, .985, .095, .062],
    face: { eyes: [[.205, 1.13], [-.205, 1.13]], eyeSize: .150, mouthY: .935, mouthSize: .30, nose: .40, brow: [.20, 1.335, .058] },
    paint: `
        float win = sup(vec2(ax / 0.455, (o.y - 1.085) / 0.325), 2.4); float f = front * step(0.62, o.y);
        vec2 g = vec2(atan(o.x, o.z) * 2.6, o.y * 5.2); g.x += 0.5 * mod(floor(g.y), 2.0); vec2 q = fract(g) - 0.5; float sd = 1.0 - smoothstep(0.8, 1.15, length(q / vec2(0.085, 0.16)));
        c = mix(c, c_c5, sd * step(o.y, 1.60) * step(0.26, o.y)); c = mix(c, c_accent, smoothstep(1.585, 1.60, o.y));
        c = mix(c, c_shade, f * (1.0 - smoothstep(1.06, 1.10, win)) * 0.18); c = mix(c, c_belly, f * (1.0 - smoothstep(0.97, 1.01, win)));
        float hr = f * (1.0 - smoothstep(0.96, 1.0, win)) * smoothstep(0.0, 0.015, o.y - 1.315 - 0.05 * sin(o.x * 9.0 + 0.8)); c = mix(c, c_c6, hr);
        c = mix(c, c_belly, smoothstep(0.605, 0.62, ax) * step(o.y, 0.80)); c = mix(c, c_accent, smoothstep(0.575, 0.585, ax) * (1.0 - smoothstep(0.605, 0.62, ax)) * step(o.y, 0.80));
        c = mix(c, c_accent, 1.0 - smoothstep(0.185, 0.195, o.y)); c = mix(c, vec3(1.0, 0.95, 0.85), 1.0 - smoothstep(0.045, 0.055, o.y));`,
    gear() {}
  },
  mudge: { /* lumpy, warty, underbite, and the kindest person in the building */
    neck: 1.08, hip: .48, shoulder: [.52, 1.06, -.02], ear: [.70, 1.66, -.04], leg: [.26, .42, 0], min: [-1.42, -.06, -1.0], max: [1.42, 2.50, 1.12], wide: 1.2, hand: [.92, .46, .18], belly: [0, .72, .34, .46],
    k: { arm: .11, leg: .10, ear: .09, neck: .20, earFrom: 1.2 },
    head(x, y, z, rx) { let d = melt(egg(x, y, z, [0, 1.70, .06], [.64, .48, .54]), egg(x, y, z, [0, 1.40, .20], [.62, .30, .52]), .16); d = melt(d, egg(x, y, z, [0, 1.60, .60], [.15, .13, .18]), .08);
      for (const [a, b, c, r] of [[.38, 2.02, .22, .07], [-.46, 1.90, .28, .055], [-.20, 2.13, .12, .05], [.55, 1.42, .44, .05]]) d = melt(d, egg(rx, y, z, [a, b, c], [r, r, r]), .05);
      d = melt(d, limb(rx, y, z, [.04, 2.14, 0], [.02, 2.36, -.04], .055, .03), .07); return melt(d, limb(rx, y, z, [-.08, 2.14, -.04], [-.20, 2.30, -.08], .045, .028), .06); },
    ears(x, y, z) { return melt(limb(x, y, z, [.60, 1.70, -.04], [1.02, 1.56, -.10], .13, .085), limb(x, y, z, [1.02, 1.56, -.10], [1.24, 1.38, -.12], .085, .045), .08); },
    torso(x, y, z) { let d = melt(egg(x, y, z, [0, .78, .04], [.62, .46, .52]), egg(x, y, z, [0, 1.12, -.16], [.52, .30, .42]), .20); return d; },
    arms(x, y, z) { return melt(limb(x, y, z, [.54, 1.06, -.02], [.88, .58, .14], .15, .15), egg(x, y, z, [.93, .45, .18], [.19, .175, .175]), .07); },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.26, .44, 0], [.28, .20, 0], .19, .18), egg(x, y, z, [.32, .12, .14], [.25, .135, .34]), .09), .012 - y); },
    cheek: [.50, 1.44, .12, .075],
    face: { eyes: [[.27, 1.76, 1], [-.27, 1.76, .70]], eyeSize: .195, mouthY: 1.335, mouthSize: .56, nose: 0, brow: [.27, 2.01, .13] },
    paint: `
        c = mix(c, c_belly, front * step(1.08, o.y) * (1.0 - smoothstep(0.90, 1.06, sup(vec2(ax / 0.52, (o.y - 1.36) / 0.20), 2.3))));
        c = mix(c, c_c5, 1.0 - smoothstep(0.75, 1.15, length((o - vec3(0.0, 1.60, 0.72)) / vec3(0.165, 0.145, 0.24))));
        float wt = min(min(length(o - vec3(0.38, 2.04, 0.24)), length(o - vec3(-0.46, 1.92, 0.30))), min(length(o - vec3(-0.20, 2.15, 0.14)), length(o - vec3(0.55, 1.42, 0.46)))); c = mix(c, c_c5, 1.0 - smoothstep(0.05, 0.09, wt));
        float sp = sin(o.x * 9.0 + 1.3) * sin(o.y * 11.0) * sin(o.z * 8.0); c = mix(c, c_c6, smoothstep(0.42, 0.60, sp) * 0.45 * step(1.1, o.y) * (1.0 - front * step(o.y, 1.6)));
        float bd = 1.0 - smoothstep(1.02, 1.03, o.y); float bib = front * (1.0 - smoothstep(0.32, 0.33, ax)) * bd; float pants = (1.0 - smoothstep(0.70, 0.71, o.y)) * (1.0 - step(0.66, ax)); float strap = step(o.y, 1.26) * step(0.9, o.y) * (1.0 - smoothstep(0.05, 0.06, abs(ax - 0.27)));
        float ov = max(max(bib, pants), strap); c = mix(c, c_accent, ov); c = mix(c, c_shade, front * bib * (1.0 - smoothstep(0.0, 0.012, abs(sup(vec2(ax / 0.17, (o.y - 0.80) / 0.11), 6.0) - 1.0) * 0.12)) * 0.6);
        c = mix(c, c_c6, 1.0 - smoothstep(0.235, 0.245, o.y));`,
    gear({ matte, front, onHead, onBody, add, P }) { const w = matte('#FFF6DC', .15), g = matte('#FFC94D', .3); for (const [x, h, r] of [[.17, .13, .10], [-.13, .10, -.10], [-.30, .07, -.2]]) { const t = add(new THREE.ConeGeometry(.042, h, 12), w, onHead, false); t.position.set(x, 1.315, front(x, 1.30) + .012); t.rotation.set(.10, 0, r); } for (const s of [1, -1]) add(new THREE.SphereGeometry(.045, 12, 10), g, onBody).position.set(.27 * s, 1.0, .46); }
  },
  posy: { /* thumb sized */
    neck: .90, hip: .40, shoulder: [.05, .62, 0], ear: [.1, 1.5, 0], leg: [.1, .1, 0], min: [-1.02, .20, -.50], max: [1.02, 2.28, .62], cell: .056, wide: .6, hand: [.42, .70, .04], belly: [0, .60, .1, .1],
    k: { arm: .05, leg: .01, ear: .05, neck: .06, earFrom: 9 },
    head(x, y, z) { const a = Math.atan2(x, y - 1.42), r = Math.hypot(x, y - 1.42), R = .64 + .13 * Math.cos(a * 7), pet = egg(r / R * .75, z + .04 + .05 * Math.cos(a * 7), 0, [0, 0, 0], [.75, .125, 1]) * .72; return melt(pet, egg(x, y, z, [0, 1.42, .08], [.40, .39, .27]), .05); },
    ears() { return 9; },
    torso(x, y, z) { return limb(x, y, z, [0, .30, 0], [0, 1.0, -.01], .075, .062); },
    arms(x, y, z) { const c = Math.cos(1.05), n = Math.sin(1.05), ox = x - .02, oy = y - .56, u = ox * c - oy * n, v = ox * n + oy * c; return melt(egg(u, v, z - .10 * v, [0, .27, 0], [.115, .26, .055]), limb(x, y, z, [0, .54, 0], [.18, .64, .0], .035, .035), .05); },
    legs() { return 9; },
    cheek: [.245, 1.33, .075, .05],
    face: { eyes: [[.150, 1.455], [-.150, 1.455]], eyeSize: .112, mouthY: 1.29, mouthSize: .24, nose: .25, brow: [.15, 1.61, .042] },
    paint: `
        float r = length(vec2(o.x, o.y - 1.42)); c = mix(c, c_earInner, front * step(0.98, o.y - 0.0) * (1.0 - smoothstep(0.40, 0.56, r))); c = mix(c, c_belly, front * step(0.92, o.y) * (1.0 - smoothstep(0.375, 0.395, r)));
        c = mix(c, c_accent, 1.0 - smoothstep(0.90, 0.95, o.y - 0.25 * smoothstep(0.0, 0.1, ax) * 0.0) * 1.0 + 0.0 * r); `,
    gear({ matte, onBody, add }) { const t = matte('#D9774F', .1), d = matte('#7A4F3A', .05); add(new THREE.LatheGeometry([[0, 0], [.26, 0], [.36, .34], [.42, .34], [.42, .46], [.33, .46]].map(p => new THREE.Vector2(p[0], p[1])), 32), t, onBody); add(new THREE.CylinderGeometry(.34, .34, .03, 28), d, onBody, false).position.y = .41; }
  },
  tumble: { /* half lamb, half rain cloud */
    neck: .80, hip: .34, shoulder: [.28, .62, .34], ear: [.36, 1.14, .34], leg: [.26, .38, -.12], min: [-1.12, -.06, -1.12], max: [1.12, 1.98, .98], wide: 1.05, hand: [.38, .34, .46], belly: [0, .74, .05, .5],
    k: { arm: .05, leg: .05, ear: .05, neck: .07, earFrom: .8 },
    head(x, y, z) { let d = egg(x, y, z, [0, 1.14, .40], [.41, .38, .36]); let w = egg(x, y, z, [0, 1.52, .18], [.36, .30, .34]); for (const [a, b, c, r] of [[.30, 1.42, .16, .27], [.17, 1.56, .36, .20], [.14, 1.66, .02, .22]]) w = melt(w, egg(x, y, z, [a, b, c], [r, r, r]), .05); return melt(d, w, .04); },
    ears(x, y, z) { return egg(x, y, z, [.56, 1.13, .32], [.24, .10, .10]); },
    torso(x, y, z) { let d = egg(x, y, z, [0, .78, -.10], [.60, .44, .60]); for (const [a, b, c, r] of [[.44, .92, -.10, .34], [.46, .70, .18, .30], [.44, .66, -.42, .33], [0, 1.08, -.34, .40], [.20, .92, -.66, .30], [.24, .56, .26, .28], [0, .74, -.80, .22]]) d = melt(d, egg(x, y, z, [a, b, c], [r, r, r]), .045); return d; },
    arms(x, y, z) { return limb(x, y, z, [.27, .60, .32], [.33, .10, .36], .095, .092); }, legs(x, y, z) { return Math.max(limb(x, y, z, [.28, .40, -.38], [.30, .10, -.38], .10, .098), .01 - y); },
    cheek: [.245, 1.05, .07, .05], face: { eyes: [[.165, 1.17], [-.165, 1.17]], eyeSize: .118, mouthY: .985, mouthSize: .24, nose: .8, brow: [.165, 1.335, .045] },
    paint: `
        float fc = 1.0 - smoothstep(0.92, 1.02, length((o - vec3(0.0, 1.13, 0.44)) / vec3(0.42, 0.375, 0.42))); c = mix(c, c_c5, 1.0 - smoothstep(0.42, 0.86, o.y));
        c = mix(c, c_belly, fc * step(0.40, o.z) * (1.0 - smoothstep(1.29, 1.33, o.y + 0.03 * sin(o.x * 26.0)))); c = mix(c, c_belly, smoothstep(0.40, 0.46, ax) * step(0.98, o.y) * step(o.y, 1.26) * step(0.18, o.z));
        c = mix(c, c_belly, (1.0 - smoothstep(0.36, 0.40, o.y)) * step(ax, 0.46)); c = mix(c, c_c6, 1.0 - smoothstep(0.13, 0.145, o.y));`,
    gear({ matte, onBody, add, parts }) { const y = matte('#FFC94D', .5); parts.bolts = []; for (const s of [1, -1]) { const p = new THREE.Shape(); [[0, .24], [-.13, -.02], [-.01, 0], [-.06, -.24], [.13, .05], [.01, .03]].forEach((q, i) => p[i ? 'lineTo' : 'moveTo'](q[0], q[1])); const m = add(new THREE.ExtrudeGeometry(p, { depth: .04, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 1 }), y, onBody, false); m.position.set(.80 * s, .80, -.06); m.rotation.y = s * Math.PI / 2; parts.bolts.push(m); } }
  },
  earl: { /* a teapot that thinks it is an elephant */
    neck: .52, hip: .34, shoulder: [.40, .46, .26], ear: [.66, 1.26, 0], leg: [.34, .36, -.24], min: [-1.42, -.06, -1.32], max: [1.42, 2.06, 1.52], cell: .066, wide: 1.1, hand: [.42, .12, .30], belly: [0, .84, .30, .5],
    k: { arm: .07, leg: .06, ear: .06, neck: .22, earFrom: .6 },
    head(x, y, z) { let d = melt(egg(x, y, z, [0, 1.12, 0], [.76, .66, .70]), egg(x, y, z, [0, .84, .03], [.80, .52, .74]), .2); d = melt(d, limb(x, y, z, [0, 1.00, .60], [0, .84, 1.00], .20, .13), .14); d = melt(d, limb(x, y, z, [0, .84, 1.00], [0, 1.08, 1.27], .13, .095), .10); return melt(d, egg(x, y, z, [0, 1.12, 1.31], [.135, .055, .125]), .04); },
    ears(x, y, z) { return egg(x, y, z, [1.00, 1.26, -.06 + .12 * (x - 1)], [.36, .42, .075]); },
    torso(x, y, z) { const h = Math.hypot(Math.hypot(y - 1.02, (z + .84) * 1.05) - .33, x) - .085; return melt(egg(x, y, z, [0, .46, 0], [.58, .30, .54]), h, .10); },
    arms(x, y, z) { return Math.max(limb(x, y, z, [.38, .46, .24], [.41, .14, .28], .17, .185), .01 - y); }, legs(x, y, z) { return Math.max(limb(x, y, z, [.38, .42, -.26], [.41, .14, -.28], .17, .185), .01 - y); },
    cheek: [.50, 1.00, .11, .07], face: { eyes: [[.335, 1.22], [-.335, 1.22]], eyeSize: .145, mouthY: .66, mouthSize: .34, nose: 0, brow: [.33, 1.45, .066] },
    paint: `
        c = mix(c, c_belly, smoothstep(-0.02, 0.02, o.z + 0.06) * (1.0 - smoothstep(0.86, 0.94, length(vec2((ax - 0.99) / 0.30, (o.y - 1.26) / 0.35)))));
        float band = max(1.0 - smoothstep(0.012, 0.022, abs(o.y - 1.66)), 1.0 - smoothstep(0.014, 0.024, abs(o.y - 0.44))); c = mix(c, c_accent, band * step(ax, 0.9)); c = mix(c, c_accent, 1.0 - smoothstep(0.075, 0.085, o.y)); c = mix(c, c_accent, smoothstep(1.105, 1.12, o.y) * step(1.12, o.z));
        vec2 f = vec2(atan(o.x, o.z) * 2.8, o.y * 3.4) ; f.x += 0.5 * mod(floor(f.y), 2.0); vec2 q = fract(f) - 0.5; float a = atan(q.x, q.y), r = length(q), pet = 1.0 - smoothstep(0.0, 0.03, r - 0.15 - 0.06 * cos(a * 5.0)); float back = smoothstep(0.1, -0.1, o.z) * step(ax, 0.86) * step(o.y, 1.58) * step(0.5, o.y);
        c = mix(c, c_accent, pet * back); c = mix(c, c_c5, back * (1.0 - smoothstep(0.05, 0.07, r)));`,
    gear({ P, matte, onHead, add, parts }) { const l = new THREE.Group(); l.position.set(0, 1.66, 0); onHead.add(l); parts.lid = l; const w = matte(P.body, .12), a = matte(P.accent, .12); const dome = []; for (let i = 0; i <= 10; i++) { const t = i / 10 * Math.PI / 2; dome.push(new THREE.Vector2(Math.cos(t) * .52, Math.sin(t) * .20 + .03)); } add(new THREE.LatheGeometry(dome, 40), w, l); add(new THREE.TorusGeometry(.52, .035, 8, 40).rotateX(Math.PI / 2), a, l); add(new THREE.SphereGeometry(.105, 18, 12), a, l).position.y = .30; }
  },
  glim: { /* a lantern jellyfish, afraid of the dark it lights up */
    neck: 1.14, hip: .70, shoulder: [.26, 1.00, .10], ear: [.1, 3, 0], leg: [.1, .4, 0], min: [-1.05, .05, -1.02], max: [1.05, 2.20, 1.02], hover: true, wide: .8, hand: [.52, .50, .20], belly: [0, 1.0, .1, .2],
    k: { arm: .05, leg: .01, ear: .01, neck: .05, earFrom: 9 },
    head(x, y, z) { const a = Math.atan2(x, z), rr = Math.hypot(x, z), low = 1.17 + .045 * Math.cos(a * 9); const dome = egg(x, y, z, [0, 1.40, 0], [.78, .64, .78]), lip = Math.hypot(rr - .73 - .03 * Math.cos(a * 9), (y - 1.20) * 1.1) - .075; return melt(-melt(-dome, y - low, .06), lip, .08); },
    ears() { return 9; },
    torso(x, y, z) { let d = egg(x, y, z, [0, 1.02, 0], [.32, .30, .32]); const n = 7, a = Math.atan2(x, z), k = Math.round(a / (2 * Math.PI / n)) * 2 * Math.PI / n, c = Math.cos(k), s = Math.sin(k), u = x * s + z * c, v = x * c - z * s; d = melt(d, limb(u, y, v, [.20, .98, 0], [.27, .58, .05], .070, .055), .05); return melt(d, limb(u, y, v, [.27, .58, .05], [.21, .26, -.03], .055, .032), .04); },
    arms(x, y, z) { return melt(limb(x, y, z, [.24, 1.02, .12], [.48, .72, .20], .070, .062), limb(x, y, z, [.48, .72, .20], [.54, .48, .20], .062, .058), .05); }, legs() { return 9; },
    cheek: [.38, 1.36, .10, .06], face: { eyes: [[.235, 1.475], [-.235, 1.475]], eyeSize: .148, mouthY: 1.325, mouthSize: .24, nose: 0, brow: [.235, 1.685, .055] },
    paint: `
        float a = atan(o.x, o.z); c = mix(c_belly, c, smoothstep(0.35, 1.25, o.y)); c = mix(c, c_accent, (1.0 - smoothstep(0.0, 0.05, abs(o.y - 1.19) - 0.045)) * smoothstep(0.52, 0.60, length(o.xz)));
        vec2 q = vec2(sin(a * 4.0) * 0.35, o.y - 1.80); float sp = 1.0 - smoothstep(0.075, 0.10, length(vec2(sin(a * 3.0) * 0.32, (o.y - 1.76)))); c = mix(c, c_c5, sp * smoothstep(0.3, -0.05, o.z)); c = mix(c, c_c5, 1.0 - smoothstep(0.26, 0.46, o.y));`,
    gear({ matte, onHead, add, parts }) { const g = add(new THREE.SphereGeometry(.15, 18, 12), new THREE.MeshBasicMaterial({ color: '#FFF3B8' }), onHead, false); g.position.set(0, 2.03, 0); g.scale.set(1, .50, 1); parts.lamp = g; }
  },
  cobble: { /* very old, very slow, very fond of moss */
    neck: 1.12, hip: .46, shoulder: [.60, 1.02, 0], ear: [.1, 3, 0], leg: [.32, .40, 0], min: [-1.42, -.06, -.95], max: [1.42, 2.28, 1.05], cell: .066, wide: 1.25, hand: [.98, .42, .16], belly: [0, .74, .3, .4],
    k: { arm: .035, leg: .035, ear: .01, neck: .035, earFrom: 9 },
    head(x, y, z) { return rock(x, y, z, [0, 1.58, .02], [.60, .47, .52], .07, 1); }, ears() { return 9; },
    torso(x, y, z) { return rock(x, y, z, [0, .76, 0], [.66, .44, .52], .08, 2); },
    arms(x, y, z) { return Math.min(rock(x, y, z, [.78, .98, 0], [.24, .23, .25], .05, 3), rock(x, y, z, [.99, .46, .14], [.25, .27, .27], .05, 4)); }, legs(x, y, z) { return Math.max(rock(x, y, z, [.34, .20, .05], [.27, .22, .32], .05, 5), .01 - y); },
    cheek: [.39, 1.47, .10, .06], face: { eyes: [[.235, 1.63], [-.235, 1.63]], eyeSize: .130, mouthY: 1.40, mouthSize: .36, nose: 0, brow: [.235, 1.80, .115] },
    paint: `
        float n = sin(o.x * 7.0 + 1.0) * sin(o.z * 6.0 + 2.0) * 0.07; float mo = smoothstep(1.83 + n, 1.88 + n, o.y); mo = max(mo, smoothstep(1.13 + n * 0.6, 1.17 + n * 0.6, o.y) * step(o.y, 1.26) * step(0.45, ax)); c = mix(c, c_accent, mo);
        float sp = sin(o.x * 19.0) * sin(o.y * 23.0) * sin(o.z * 21.0); c = mix(c, c_c5, smoothstep(0.5, 0.65, sp) * 0.6 * (1.0 - mo)); c = mix(c, c_belly, front * 0.55 * (1.0 - smoothstep(0.75, 1.0, length(vec2(ax / 0.46, (o.y - 1.53) / 0.27)))));`,
    gear({ matte, onHead, onBody, add, parts }) { const m = new THREE.MeshStandardMaterial({ color: lin('#7FE3EA'), roughness: .15, emissive: lin('#35B9CC'), emissiveIntensity: .45, flatShading: true }); parts.gems = []; const cr = (p, x, y, z, h, rx, rz) => { const g = add(merge([[new THREE.CylinderGeometry(.09, .11, h, 6).translate(0, h / 2, 0), lin('#fff')], [new THREE.ConeGeometry(.09, .12, 6).translate(0, h + .06, 0), lin('#fff')]]), m, p); g.position.set(x, y, z); g.rotation.set(rx, 0, rz); parts.gems.push(g); }; cr(onHead, .24, 1.90, -.12, .30, -.2, -.35); cr(onHead, .40, 1.82, -.16, .16, -.2, -.8); cr(onBody, -.36, 1.02, -.34, .28, -.8, .3); cr(onBody, -.12, 1.06, -.40, .18, -.9, -.1); const d = new THREE.Group(); d.position.set(-.26, 2.02, .16); onHead.add(d); const w = matte('#FFFFFF', .15); for (let i = 0; i < 6; i++) { const q = add(new THREE.SphereGeometry(.045, 8, 6).scale(1.3, .35, .8).translate(.07, 0, 0), w, d, false); q.rotation.y = i * 1.047; } add(new THREE.SphereGeometry(.045, 10, 8), matte('#FFC94D', .3), d, false); }
  },
  ember: { /* the dragon out of the picture book */
    neck: 1.02, hip: .44, shoulder: [.33, .90, .04], ear: [.30, 1.98, -.06], leg: [.21, .42, 0], min: [-1.12, -.06, -1.36], max: [1.12, 2.52, 1.02], wide: 1, belly: [0, .70, .28, .4],
    k: { arm: .08, leg: .09, ear: .06, neck: .12, earFrom: 1.6 },
    head(x, y, z) { let d = melt(egg(x, y, z, [0, 1.62, 0], [.62, .52, .55]), egg(x, y, z, [.28, 1.44, .10], [.40, .32, .42]), .2); d = melt(d, egg(x, y, z, [0, 1.40, .48], [.32, .19, .24]), .14); return melt(d, melt(egg(x, y, z, [.76, 1.60, -.10], [.22, .10, .05]), egg(x, y, z, [.72, 1.42, -.08], [.20, .085, .05]), .06), .08); },
    ears(x, y, z) { return melt(limb(x, y, z, [.27, 1.98, -.06], [.39, 2.20, -.16], .105, .080), limb(x, y, z, [.39, 2.20, -.16], [.38, 2.38, -.12], .080, .050), .05); },
    torso(x, y, z) { let d = melt(egg(x, y, z, [0, .72, .02], [.46, .41, .42]), egg(x, y, z, [0, .98, 0], [.32, .20, .28]), .15); d = melt(d, limb(x, y, z, [0, .52, -.32], [0, .24, -.80], .17, .11), .12); d = melt(d, limb(x, y, z, [0, .24, -.80], [0, .42, -1.10], .11, .065), .07); for (const [b, c, r] of [[1.02, -.32, .075], [.78, -.45, .085], [.54, -.56, .075]]) d = melt(d, egg(x, y, z, [0, b, c], [.045, r * 1.3, r * 1.2]), .04); return melt(d, egg(x, y, z, [0, .54, -1.18], [.045, .15, .12]), .05); },
    arms(x, y, z) { return melt(limb(x, y, z, [.33, .92, .04], [.62, .72, .14], .105, .105), egg(x, y, z, [.67, .68, .15], [.125, .12, .115]), .05); }, legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.22, .44, 0], [.25, .20, 0], .17, .155), egg(x, y, z, [.26, .12, .10], [.18, .13, .26]), .08), .012 - y); },
    cheek: [.48, 1.38, .12, .075], face: { eyes: [[.285, 1.63], [-.285, 1.63]], eyeSize: .185, mouthY: 1.295, mouthSize: .42, nose: 0, brow: [.285, 1.875, .075] },
    paint: `
        float bl = front * step(o.y, 1.14) * (1.0 - smoothstep(0.94, 1.03, sup(vec2(ax / 0.29, (o.y - 0.68) / 0.36), 2.2))); c = mix(c, c_belly, bl); c = mix(c, c_shade, bl * 0.28 * (1.0 - smoothstep(0.006, 0.018, abs(mod(o.y, 0.13) - 0.065))));
        c = mix(c, c_belly, front * step(1.15, o.y) * (1.0 - smoothstep(0.90, 1.04, length(vec2(ax / 0.42, (o.y - 1.35) / 0.19))))); float ns = length(vec2(ax - 0.10, o.y - 1.47)); c = mix(c, vec3(0.012, 0.022, 0.07), front * step(0.4, o.z) * (1.0 - smoothstep(0.020, 0.028, ns)));
        c = mix(c, c_accent, smoothstep(2.02, 2.10, o.y)); c = mix(c, c_accent, smoothstep(0.66, 0.74, ax) * step(1.2, o.y)); c = mix(c, c_accent, step(ax, 0.07) * smoothstep(-0.36, -0.42, o.z + 0.30 * smoothstep(0.5, 1.1, o.y)) * step(0.40, o.y)); float sp = length(vec2(ax - 0.36, o.y - 1.92)); c = mix(c, c_c5, 1.0 - smoothstep(0.045, 0.06, min(sp, length(vec2(ax - 0.50, o.y - 1.82)))));`,
    gear({ P, matte, onBody, add, parts }) { const m = matte(P.accent, .15), g = matte(P.belly, .1); parts.wings = []; for (const s of [1, -1]) { const w = new THREE.Group(); w.position.set(.20 * s, 1.00, -.34); w.rotation.set(.1, s * .5, 0); onBody.add(w); add(blob(26, 14, (a, t) => { const x = t, up = .34 * Math.sin(Math.PI * Math.pow(t, .7)) + .05, sc = 1 + .16 * Math.cos(t * 15); return [s * x * .74, .12 + x * .22 + Math.cos(a) * up * (Math.cos(a) < 0 ? sc : 1), Math.sin(a) * .035 * Math.sin(Math.PI * clamp(t, .02, .98))]; }), m, w); add(new THREE.CylinderGeometry(.03, .045, .72, 8).rotateZ(-s * 1.15).translate(s * .32, .26, .02), g, w, false); parts.wings.push(w); } }
  },
  nib: { /* an octopus whose feelings show on the outside */
    neck: .74, hip: .40, shoulder: [.42, .68, .22], ear: [.1, 3, 0], leg: [.1, .1, 0], min: [-1.22, -.05, -1.12], max: [1.22, 2.14, 1.14], wide: 1.15, hand: [.88, .52, .42], belly: [0, .8, .3, .4],
    k: { arm: .10, leg: .01, ear: .01, neck: .22, earFrom: 9 },
    head(x, y, z) { return melt(egg(x, y, z, [0, 1.40, -.05], [.66, .64, .62]), egg(x, y, z, [0, .98, .04], [.60, .40, .56]), .22); }, ears() { return 9; },
    torso(x, y, z) { let d = egg(x, y, z, [0, .62, 0], [.46, .30, .44]); const n = 7, a = Math.atan2(x, z) + .449, k = Math.round(a / (2 * Math.PI / n)) * 2 * Math.PI / n - .449, c = Math.cos(k), s = Math.sin(k), u = x * s + z * c, v = x * c - z * s; d = melt(d, limb(u, y, v, [.24, .56, 0], [.60, .13, .04], .19, .125), .07); return melt(d, melt(limb(u, y, v, [.60, .13, .04], [.86, .11, -.06], .125, .085), limb(u, y, v, [.86, .11, -.06], [.94, .23, -.10], .085, .055), .05), .06); },
    arms(x, y, z) { return melt(limb(x, y, z, [.42, .74, .20], [.74, .60, .36], .135, .10), limb(x, y, z, [.74, .60, .36], [.88, .74, .44], .10, .070), .07); }, legs() { return 9; },
    cheek: [.42, .98, .11, .07], face: { eyes: [[.245, 1.17], [-.245, 1.17]], eyeSize: .172, mouthY: .915, mouthSize: .34, nose: 0, brow: [.245, 1.405, .066] },
    paint: `
        c = mix(c, c_belly, smoothstep(0.20, -0.02, o.y - 0.10 * length(o.xz)) * step(o.y, 0.36) * 0.9); vec3 q = o * vec3(3.6, 3.6, 3.6); float sp = min(length((o.xy - vec2(0.36, 1.62)) / vec2(0.09, 0.075)), min(length((o.xy - vec2(-0.30, 1.72)) / vec2(0.065, 0.055)), length((o.xy - vec2(-0.45, 1.52)) / vec2(0.055, 0.05)))); c = mix(c, c_c5, front * (1.0 - smoothstep(0.85, 1.05, sp)));
        float r = length(o.xz), an = atan(o.x, o.z) * 7.0; c = mix(c, c_c5, step(o.y, 0.30) * step(0.55, r) * (1.0 - smoothstep(0.30, 0.42, length(vec2(fract(r * 7.0) - 0.5, sin(an * 0.5 + 1.57) * 0.0)))) * 0.0); c = mix(c, c_c5, smoothstep(0.80, 0.92, r) * step(o.y, 0.9));`,
    gear({ P, matte, onHead, add }) { const a = matte(P.accent, .12), w = matte('#FFF3D6', .15), g = new THREE.Group(); g.position.set(.10, 1.76, -.10); g.rotation.set(-.18, 0, -.20); g.scale.setScalar(.92); onHead.add(g); const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12 * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(t) * .56 + .001, Math.sin(t) * .46)); } const h = new THREE.LatheGeometry(pts, 60), p = h.attributes.position; for (let i = 0; i < p.count; i++) { const an = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + .03 * Math.sin(an * 20); p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k); } h.computeVertexNormals(); add(h, a, g); const b = add(new THREE.TorusGeometry(.55, .10, 12, 48).rotateX(Math.PI / 2), w, g); b.scale.y = 1.2; add(blob(18, 12, (u, t) => { const q = t * Math.PI, r = .155 * (1 + .10 * Math.sin(u * 6) * Math.sin(q * 5)); return [Math.sin(u) * Math.sin(q) * r, -Math.cos(q) * r + .56, Math.cos(u) * Math.sin(q) * r]; }), w, g); }
  },
  pudge: { /* a pudding. Wobbles before, during and after everything */
    neck: .40, hip: .22, shoulder: [.62, .70, .12], ear: [.1, 3, 0], leg: [.30, .20, .06], min: [-1.22, -.05, -.98], max: [1.22, 1.90, 1.0], wide: 1.1, hand: [.92, .56, .24], belly: [0, .62, .3, .5],
    k: { arm: .07, leg: .05, ear: .01, neck: .3, earFrom: 9 },
    head(x, y, z) { const a = Math.atan2(x, z), r = lerp(.80, .54, smooth(.10, 1.52, y)) + .020 * Math.cos(a * 12) * smooth(1.2, .4, y), side = (Math.hypot(x, z) - r) * .92, cut = Math.max(.18 - y, y - 1.50); return -melt(-side, -cut, .17); }, ears() { return 9; },
    torso(x, y, z) { return egg(x, y, z, [0, .40, 0], [.60, .20, .60]); }, arms(x, y, z) { return limb(x, y, z, [.62, .72, .12], [.92, .58, .24], .115, .125); }, legs(x, y, z) { return Math.max(egg(x, y, z, [.30, .11, .20], [.19, .12, .24]), .01 - y); },
    cheek: [.46, .74, .13, .08], face: { eyes: [[.27, .93], [-.27, .93]], eyeSize: .165, mouthY: .70, mouthSize: .38, nose: 0, brow: [.27, 1.15, .06] },
    paint: `
        float a = atan(o.x, o.z), dr = 1.27 - 0.10 * sin(a * 5.0 + 0.6) - 0.05 * sin(a * 8.0); float cap = smoothstep(dr - 0.012, dr + 0.012, o.y); c = mix(c, c_shade, (smoothstep(dr - 0.09, dr, o.y) - cap) * 0.22); c = mix(c, c_accent, cap); c = mix(c, c_c5, cap * smoothstep(0.30, 0.05, abs(o.y - dr - 0.10) + abs(sin(a * 2.5)) * 0.2) * 0.35); c = mix(c, c_c6, 1.0 - smoothstep(0.215, 0.225, o.y));`,
    gear({ P, matte, onHead, add, parts }) { const cr = matte('#FFFBF2', .2), g = new THREE.Group(); g.position.set(0, 1.50, 0); onHead.add(g); add(blob(24, 14, (u, t) => { const q = t * Math.PI, r = Math.sin(q) * .24 * (1 + .12 * Math.cos(u * 6 + t * 6)); return [Math.sin(u) * r, .06 - Math.cos(q) * .11 + (t > .8 ? (t - .8) * .4 : 0), Math.cos(u) * r]; }), cr, g); const c = new THREE.Group(); c.position.y = .27; g.add(c); parts.cherry = c; add(new THREE.SphereGeometry(.125, 20, 14), new THREE.MeshStandardMaterial({ color: lin('#E8304A'), roughness: .18, emissive: lin('#E8304A'), emissiveIntensity: .15 }), c); const s = add(new THREE.CylinderGeometry(.012, .016, .22, 6), matte('#7A4F3A', .1), c, false); s.position.set(.03, .20, 0); s.rotation.z = -.3; }
  },
  vesper: { /* a moon moth bat, awake at the wrong time */
    neck: 1.00, hip: .42, shoulder: [.30, .92, -.04], ear: [.40, 1.96, -.02], leg: [.15, .36, 0], min: [-1.42, -.06, -.80], max: [1.42, 2.80, .92], wide: .85, hand: [.92, .72, -.08], belly: [0, .70, .25, .36],
    k: { arm: .06, leg: .05, ear: .09, neck: .10, earFrom: 1.6 },
    head(x, y, z) { let d = melt(egg(x, y, z, [0, 1.60, 0], [.64, .52, .54]), egg(x, y, z, [.32, 1.44, .08], [.38, .30, .40]), .2); return melt(d, egg(x, y, z, [0, 1.40, .44], [.16, .11, .13]), .12); },
    ears(x, y, z) { const s = .34, c = Math.cos(s), n = Math.sin(s), ox = x - .40, oy = y - 1.94, u = ox * c - oy * n, v = ox * n + oy * c; return melt(egg(u, v, z + .02, [0, .30, 0], [.225, .42, .085]), limb(u, v, z + .02, [0, .45, 0], [.05, .72, 0], .11, .05), .10); },
    torso(x, y, z) { let d = egg(x, y, z, [0, .72, 0], [.38, .40, .35]); const a = Math.atan2(x, z); return melt(d, egg(x, y, z, [0, 1.02, 0], [.44 + .05 * Math.cos(a * 8), .15, .40 + .05 * Math.cos(a * 8)]), .08); },
    arms(x, y, z) { const u = clamp((x - .28) / .98, 0, 1), top = 1.06 + .20 * Math.sin(u * 2.6), low = .30 + .28 * u + .075 * Math.abs(Math.sin(u * 9.4)), my = (top + low) / 2, h = Math.max(.03, (top - low) / 2); return Math.max(Math.abs(y - my) - h, Math.abs(z + .10 + .10 * u) - lerp(.055, .032, u), .26 - x, x - 1.24) * .70 - .024; },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.16, .40, 0], [.17, .14, 0], .09, .08), egg(x, y, z, [.18, .075, .07], [.11, .08, .17]), .05), .01 - y); },
    cheek: [.44, 1.41, .11, .07], face: { eyes: [[.265, 1.60], [-.265, 1.60]], eyeSize: .195, mouthY: 1.305, mouthSize: .32, nose: .75, brow: [.265, 1.865, .066] },
    paint: `
        float lobe = length(vec2((ax - 0.25) / 0.27, (o.y - 1.60) / 0.27)); c = mix(c, c_belly, front * step(1.16, o.y) * (1.0 - smoothstep(0.92, 1.04, min(lobe, length(vec2(ax / 0.34, (o.y - 1.38) / 0.17))))));
        float rf = 0.93 - 0.05 * abs(sin(atan(o.x, o.z + 0.001) * 4.0)); c = mix(c, c_c5, smoothstep(rf - 0.015, rf + 0.015, o.y) * (1.0 - smoothstep(1.14, 1.19, o.y)) * (1.0 - smoothstep(0.46, 0.50, length(o.xz)))); c = mix(c, c_belly, front * step(o.y, 0.90) * (1.0 - smoothstep(0.9, 1.05, length(vec2(ax / 0.22, (o.y - 0.64) / 0.24)))));
        float wing = smoothstep(0.42, 0.50, ax) * step(o.y, 1.34); c = mix(c, c_c6, wing * smoothstep(0.55, 1.15, ax + 0.0)); vec2 m = vec2(ax - 0.82, o.y - 0.90); float mo = (1.0 - smoothstep(0.125, 0.135, length(m))) * smoothstep(0.115, 0.125, length(m - vec2(0.055, 0.035))); c = mix(c, c_accent, wing * mo); float st = min(min(length(m - vec2(0.22, 0.12)), length(m - vec2(-0.20, 0.16))), length(m - vec2(0.06, -0.24))); c = mix(c, c_accent, wing * (1.0 - smoothstep(0.018, 0.028, st)));
        vec2 e = vec2(ax - 0.40, o.y - 1.94); e = vec2(e.x * 0.943 - e.y * 0.333, e.x * 0.333 + e.y * 0.943); c = mix(c, c_earInner, smoothstep(0.02, 0.06, o.z) * step(2.0, o.y) * (1.0 - smoothstep(0.8, 1.05, length(vec2(e.x / 0.13, (e.y - 0.32) / 0.32))))); c = mix(c, c_c5, 1.0 - smoothstep(0.13, 0.15, o.y));`,
    gear() {}
  },
  opal: { /* the prettiest person in the kingdom, and she knows */
    neck: 1.30, hip: .54, shoulder: [.36, .92, -.02], ear: [.05, 2.06, 0], leg: [.15, .46, 0], min: [-1.05, -.06, -1.05], max: [1.05, 2.66, .85], cell: .054, wide: .8, hand: [.60, .74, .04], belly: [0, .84, .2, .34],
    k: { arm: .05, leg: .05, ear: .03, neck: .16, earFrom: 1.8 },
    head(x, y, z) { return melt(egg(x, y, z, [0, 1.78, .05], [.50, .43, .44]), limb(x, y, z, [0, 1.06, -.02], [0, 1.48, .02], .20, .135), .12); },
    ears(x, y, z) { return melt(limb(x, y, z, [.03, 2.12, .02], [.13, 2.40, -.04], .030, .026), egg(x, y, z, [.145, 2.45, -.05], [.072, .085, .055]), .03); },
    torso(x, y, z) { let d = melt(egg(x, y, z, [0, .86, -.04], [.44, .38, .44]), egg(x, y, z, [0, 1.06, 0], [.30, .22, .28]), .16); return melt(d, limb(x, y, z, [0, .86, -.36], [0, .72, -.82], .20, .09), .14); },
    arms(x, y, z) { return melt(egg(x, y, z, [.47, .84, -.04], [.115, .26, .27]), limb(x, y, z, [.47, .74, -.10], [.58, .56, -.30], .12, .05), .08); }, legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.15, .52, 0], [.16, .08, .02], .060, .042), melt(egg(x, y, z, [.17, .04, .11], [.055, .04, .15]), egg(x, y, z, [.21, .04, .07], [.10, .035, .06]), .03), .04), .006 - y); },
    cheek: [.33, 1.66, .085, .055], face: { eyes: [[.205, 1.82], [-.205, 1.82]], eyeSize: .148, mouthY: 1.56, mouthSize: .05, nose: 0, brow: [.205, 2.03, .055], beak: true },
    paint: `
        c = mix(c, c_c6, smoothstep(1.46, 1.10, o.y) * smoothstep(0.5, 0.9, o.y) * 0.55); float sc = length(vec2(fract(atan(o.x, o.z) * 3.2 + 0.5 * mod(floor(o.y * 9.0), 2.0)) - 0.5, fract(o.y * 9.0) - 0.9)); c = mix(c, c_c5, front * step(0.62, o.y) * step(o.y, 1.24) * step(ax, 0.36) * smoothstep(0.36, 0.44, sc) * (1.0 - smoothstep(0.46, 0.54, sc)) * 0.7);
        c = mix(c, c_accent, smoothstep(2.34, 2.38, o.y)); c = mix(c, c_accent, smoothstep(0.40, 0.46, ax) * step(o.y, 0.80) * step(0.4, o.y)); c = mix(c, c_c5, smoothstep(0.42, 0.48, ax) * smoothstep(0.80, 0.82, o.y) * (1.0 - smoothstep(0.88, 0.90, o.y))); c = mix(c, c_c5, 1.0 - smoothstep(0.42, 0.46, o.y)); float sh = length(vec2((ax - 0.27) / 0.16, (o.y - 1.965) / 0.035)); c = mix(c, c_accent, front * step(1.7, o.y) * (1.0 - smoothstep(0.8, 1.1, sh)) * 0.7);`,
    gear({ P, matte, front, onHead, onBody, add, parts }) { const m = matte('#FFB84D', .15), b = new THREE.Group(); b.position.set(0, 1.695, front(0, 1.69) - .02); onHead.add(b); const mk = q => { const g = new THREE.Group(); b.add(g); const c = add(new THREE.ConeGeometry(.055, .15, 18).rotateX(Math.PI / 2).translate(0, 0, .06), m, g, false); c.scale.set(1.1, q ? .85 : .5, 1); return g; }; parts.beakUp = mk(1); parts.beakLow = mk(0); parts.beakLow.position.y = -.014;
      const fan = new THREE.Group(); fan.position.set(0, .82, -.58); fan.rotation.x = -.18; onBody.add(fan); parts.fan = fan; const f1 = lin('#BFEFE6'), f2 = lin(P.accent), f3 = lin(P.c5), f4 = lin('#FFD87A'), geo = merge([[blob(16, 14, (a, t) => { const w = .20 * Math.pow(Math.sin(Math.PI * Math.pow(t, .62)), .9) + .012; return [Math.sin(a) * w, t * 1.42, Math.cos(a) * .028]; }), (x, y) => { const d = Math.hypot(x, (y - 1.10) * .85); return d < .055 ? lin('#1E2A4A') : d < .10 ? f4 : d < .145 ? f3 : f1.clone().lerp(f2, smooth(.1, .8, y)); }]]), fm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6 }); for (let i = 0; i < 13; i++) { const q = add(geo, fm, fan); q.userData.a = (i - 6) / 6; q.position.z = -Math.abs(i - 6) * .010 - (i % 2) * .02; } }
  },
  dot: { /* a ladybird. She could stand on Buddy's nose */
    neck: .50, hip: .30, shoulder: [.30, .42, .22], ear: [.12, .96, .36], leg: [.30, .24, -.14], min: [-.92, -.05, -.92], max: [.92, 1.42, .92], cell: .046, wide: .9, hand: [.52, .24, .36], belly: [0, .48, .1, .3],
    k: { arm: .03, leg: .03, ear: .03, neck: .05, earFrom: .8 },
    head(x, y, z) { return egg(x, y, z, [0, .64, .40], [.40, .36, .32]); }, ears(x, y, z) { return melt(limb(x, y, z, [.12, .96, .38], [.24, 1.20, .42], .028, .024), egg(x, y, z, [.26, 1.25, .43], [.062, .062, .062]), .03); },
    torso(x, y, z) { const sh = Math.max(egg(x, y, z, [0, .46, -.16], [.64, .56, .60]), .20 - y); return sh - .015 + .030 * Math.exp(-x * x * 900) * smooth(.3, .8, y); }, arms(x, y, z) { return limb(x, y, z, [.30, .34, .22], [.52, .16, .36], .062, .068); }, legs(x, y, z) { return Math.max(Math.min(limb(x, y, z, [.42, .24, -.02], [.66, .06, .02], .055, .060), limb(x, y, z, [.38, .24, -.38], [.58, .06, -.48], .055, .060)), .004 - y); },
    cheek: [.255, .56, .075, .05], face: { eyes: [[.165, .69], [-.165, .69]], eyeSize: .122, mouthY: .505, mouthSize: .25, nose: 0, brow: [.165, .865, .045] },
    paint: `
        float sh = step(0.20, o.y) * smoothstep(0.17, 0.14, o.z - 0.10 * smoothstep(0.6, 1.0, o.y)); vec3 body = c_accent; c = mix(body, c, sh); vec2 q = vec2(ax, o.z); float d1 = min(min(length(q - vec2(0.30, -0.02)) - 0.10, length(q - vec2(0.36, -0.36)) - 0.115), min(length(q - vec2(0.14, -0.56)) - 0.085, length(vec2(o.x, o.z) - vec2(0.0, 0.03)) - 0.09)); c = mix(c, c_accent, sh * (1.0 - smoothstep(0.0, 0.015, d1))); c = mix(c, c_accent, sh * (1.0 - smoothstep(0.010, 0.018, ax)));
        c = mix(c, c_belly, step(0.52, o.z) * step(0.3, o.y) * (1.0 - smoothstep(0.90, 1.02, length(vec2(ax / 0.30, (o.y - 0.61) / 0.22)))));`,
    gear() {}
  },
  grumbo: {
    neck: 1.42, hip: .55, shoulder: [.58, 1.28, 0], ear: [.52, 1.88, 0], leg: [.32, .45, 0], min: [-1.50, -.06, -1.22], max: [1.50, 2.62, 1.10], cell: .070, wide: 1.55,
    k: { arm: .16, leg: .12, ear: .08, neck: .22, earFrom: 1.4 },
    head(x, y, z, rx) {
      let d = melt(egg(x, y, z, [0, 1.80, .14], [.60, .46, .46]), egg(x, y, z, [.25, 1.63, .26], [.36, .28, .36]), .22);
      d = melt(d, limb(rx, y, z, [-.04, 2.20, .10], [.02, 2.40, .16], .12, .09), .12); d = melt(d, limb(rx, y, z, [.02, 2.40, .16], [.16, 2.46, .20], .09, .055), .08);
      return melt(d, limb(rx, y, z, [.10, 2.18, .10], [.30, 2.30, .10], .10, .055), .10);
    },
    ears(x, y, z) { return egg(x, y, z, [.70, 1.92, -.02], [.255, .265, .12]); },
    torso(x, y, z) {
      let d = melt(egg(x, y, z, [0, 1.02, 0], [.72, .66, .56]), egg(x, y, z, [0, .72, .10], [.66, .46, .54]), .20);
      d = melt(d, limb(x, y, z, [0, .45, -.48], [0, .42, -.85], .12, .10), .10); d = melt(d, limb(x, y, z, [0, .42, -.85], [0, .80, -1.02], .10, .11), .08);
      return d - .016 * Math.sin(y * 21 + Math.sin(x * 11) * 1.7) * (1 - smooth(.1, .4, z));     // shaggy
    },
    arms(x, y, z) { return melt(limb(x, y, z, [.58, 1.28, 0], [1.02, .66, .12], .21, .23) - .014 * Math.sin(y * 21 + z * 9), egg(x, y, z, [1.07, .44, .16], [.29, .27, .28]), .10); },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [.32, .48, 0], [.35, .22, 0], .235, .235), egg(x, y, z, [.38, .14, .14], [.27, .165, .34]), .10), .012 - y); },
    cheek: [.42, 1.60, .12, .08],
    face: { eyes: [[.255, 1.80], [-.255, 1.80]], eyeSize: .165, mouthY: 1.545, mouthSize: .46, nose: 1.25, brow: [.25, 2.045, .10] },
    paint: `
        float strand = 0.5 + 0.5 * sin(o.y * 21.0 + sin(ax * 11.0) * 1.7); c = mix(c, c_c6, strand * 0.30 * (1.0 - smoothstep(1.9, 2.3, o.y)));
        float fa = min(length(vec2((ax - 0.24) / 0.235, (o.y - 1.82) / 0.215)), sup(vec2(ax / 0.50, (o.y - 1.585) / 0.215), 2.4));
        c = mix(c, c_belly, front * step(1.32, o.y) * smoothstep(0.15, 0.25, o.z) * (1.0 - smoothstep(0.96, 1.02, fa)));
        float be = sup(vec2(ax / 0.45, (o.y - 0.82) / 0.40), 2.2); c = mix(c, c_c5, front * step(o.y, 1.30) * (1.0 - smoothstep(0.92, 1.04, be)));
        c = mix(c, c_belly, 1.0 - smoothstep(0.98, 1.05, length((o - vec3(sign(o.x) * 1.07, 0.40, 0.18)) / vec3(0.30, 0.27, 0.30))));
        c = mix(c, c_belly, 1.0 - smoothstep(0.17, 0.20, o.y));
        c = mix(c, c_earInner, smoothstep(0.02, 0.06, o.z) * (1.0 - smoothstep(0.85, 1.05, length(vec2((ax - 0.71) / 0.155, (o.y - 1.92) / 0.165)))));
        c = mix(c, c_c5, 1.0 - smoothstep(0.10, 0.16, length(o - vec3(0.0, 0.82, -1.02))));`,
    gear({ P, matte, front, onHead, add }) {
      const white = matte('#FFFFFF', .15);
      for (const s of [1, -1]) { const t = add(new THREE.ConeGeometry(.035, .085, 10), white, onHead, false), x = .13 * s; t.position.set(x, 1.555, front(x, 1.53) + .012); t.rotation.set(.12, 0, -.12 * s); } // two tiny tusks
      const d = new THREE.Group(); d.position.set(-.30, 2.20, .32); d.rotation.set(.75, 0, .35); onHead.add(d);
      for (let i = 0; i < 7; i++) { const p = add(new THREE.SphereGeometry(.055, 10, 6).scale(1.35, .35, .8).translate(.095, 0, 0), white, d, false); p.rotation.y = i / 7 * Math.PI * 2; }
      add(new THREE.SphereGeometry(.055, 12, 8).scale(1, .6, 1), matte(P.accent, .3), d, false).position.y = .015;
    }
  },
  zib: {
    neck: 1.02, hip: .55, shoulder: [.22, .88, .02], ear: [.22, 1.88, 0], leg: [.1, .4, 0], min: [-1.05, .06, -.75], max: [1.05, 2.62, .85], hover: true, wide: .75,
    k: { arm: .07, leg: .01, ear: .08, neck: .14, earFrom: 1.7 },
    head(x, y, z) { return melt(egg(x, y, z, [0, 1.50, 0], [.66, .50, .55]), egg(x, y, z, [.30, 1.36, .06], [.36, .28, .40]), .20); },
    ears(x, y, z) { return melt(limb(x, y, z, [.22, 1.88, 0], [.44, 2.28, .02], .058, .040), egg(x, y, z, [.47, 2.35, .02], [.125, .125, .125]), .05); },
    torso(x, y, z) { let d = egg(x, y, z, [0, .80, 0], [.30, .33, .27]); d = melt(d, limb(x, y, z, [0, .62, 0], [.0, .34, -.08], .20, .09), .14); return melt(d, limb(x, y, z, [0, .34, -.08], [0, .22, -.24], .09, .045), .07); },
    arms(x, y, z) { return melt(limb(x, y, z, [.22, .90, .02], [.55, .74, .12], .062, .070), egg(x, y, z, [.60, .71, .14], [.105, .095, .10]), .05); },
    legs() { return 9; },
    cheek: [.46, 1.32, .10, .062],
    face: { eyes: [[.30, 1.475], [-.30, 1.475], [0, 1.70, .72]], eyeSize: .185, mouthY: 1.285, mouthSize: .32, nose: 0, brow: [.31, 1.735, .062] },
    paint: `
        float sp = min(min(length((o.xy - vec2(-0.42, 1.80)) / vec2(0.085, 0.06)), length((o.xy - vec2(0.36, 1.86)) / vec2(0.06, 0.045))), length((o.xy - vec2(-0.27, 1.90)) / vec2(0.045, 0.035)));
        c = mix(c, c_c5, front * (1.0 - smoothstep(0.85, 1.05, sp)));
        c = mix(c, c_belly, front * step(o.y, 1.1) * (1.0 - smoothstep(0.90, 1.05, length(vec2(ax / 0.17, (o.y - 0.80) / 0.20)))));
        c = mix(c, c_accent, smoothstep(2.18, 2.24, o.y)); c = mix(c, c_accent, (1.0 - smoothstep(0.26, 0.44, o.y)) * 0.8);
        c = mix(c, c_belly, step(o.y, 1.02) * smoothstep(0.50, 0.55, ax));`,
    gear() {}
  }
};
/* ---------- the people of Marmalade Town ----------
   folk() is a two-legged body with sliders. beast() walks on four legs. fowl() is a bird. */
const nn = v => v.toFixed(3);
const folk = o => {
  const L = o.L || .42, T = o.T || .60, R = o.head || [.60, .52, .55], w = o.w || [.42, .32], NK = L + T, HY = NK + R[1] * (o.up || .86), SH = NK - .14, sx = w[1] - .02, al = o.arm || 1, ra = o.ra || .105, hx = sx + .34 * al, hy = SH - .27 * al, E = o.eye || [.39, -.04, .28], ft = o.foot || 1, lr = o.lr || .15, lx = w[0] * .48;
  const q = { L, T, R, NK, HY, SH, hx, hy, sx, NC: NK - .20 * R[1] - .02, w };
  q.cloth = (top, legs, shoe, sleeve) => `
        float bd = 1.0 - smoothstep(${nn(q.NC)}, ${nn(q.NC + .012)}, o.y); float hnd = bd * smoothstep(${nn(hx - .10 + (sleeve || 0))}, ${nn(hx - .088 + (sleeve || 0))}, ax) * step(${nn(hy - .22)}, o.y);
        c = mix(c, ${top}, bd); c = mix(c, ${legs}, 1.0 - smoothstep(${nn(L - .01)}, ${nn(L + .002)}, o.y)); c = mix(c, ${o.skin || 'diffuse'}, hnd); c = mix(c, ${shoe}, 1.0 - smoothstep(0.205, 0.215, o.y));`;
  q.muzzle = (a, b, col) => `
        c = mix(c, ${col || 'c_belly'}, front * step(${nn(q.NC)}, o.y) * (1.0 - smoothstep(0.92, 1.05, sup(vec2(ax / ${nn(a)}, (o.y - ${nn(HY - R[1] * .46)}) / ${nn(b)}), 2.2))));`;
  return {
    neck: NK + .04, hip: L, shoulder: [sx, SH, .02], ear: o.ear ? o.ear(q) : [R[0] * .6, HY + R[1] * .8, 0], leg: [lx, L, 0], min: [-(hx + (o.side || .32)), -.06, -(o.back || .95)], max: [hx + (o.side || .32), HY + R[1] + (o.top || .55), R[2] + (o.fwd || .45)], cell: o.cell || .060, wide: o.wide || w[0] * 2.3, hand: [hx, hy, .11], belly: [0, L + T * .42, w[0] * .55, w[0] * .95],
    k: Object.assign({ arm: .08, leg: .08, ear: .06, neck: .08, earFrom: HY + .05 }, o.k), q,
    head(x, y, z, rx) { let d = melt(egg(x, y, z, [0, HY, 0], R), egg(x, y, z, [R[0] * .40, HY - R[1] * .46, .09], [R[0] * .62, R[1] * .58, R[2] * .84]), .22); if (o.muz) d = melt(d, egg(x, y, z, [0, HY - R[1] * .44, R[2] * .84], o.muz), .14); return o.headAdd ? o.headAdd(d, x, y, z, rx, q) : d; },
    ears(x, y, z) { return o.ears ? o.ears(x, y, z, q) : 9; },
    torso(x, y, z) { let d; if (o.skirt) { const r = lerp(o.skirt, w[1] * .8, smooth(o.hem || .3, NK - .1, y)) + .014 * Math.cos(Math.atan2(x, z) * 9) * (1 - smooth(.36, .8, y)); d = -melt(-(Math.hypot(x, z * 1.08) - r) * .78, -Math.max((o.hem || .3) - y, y - NK), .09); } else d = melt(egg(x, y, z, [0, L + T * .34, .02], [w[0], T * .60, w[0] * .92]), egg(x, y, z, [0, NK - .10, 0], [w[1], T * .36, w[1] * .86]), .16); return o.torsoAdd ? o.torsoAdd(d, x, y, z, q) : d; },
    arms(x, y, z) { const one = (a, b) => melt(limb(x, y, z, [sx, a, .02], [hx - .02, b + .02, .10], ra, ra * .96), egg(x, y, z, [hx + .02, b, .11], [ra * 1.12, ra * 1.12, ra * 1.06]), .04); const d = one(SH, hy); return o.arms4 ? Math.min(d, one(SH - .30, hy - .22)) : d; },
    legs(x, y, z) { return Math.max(melt(limb(x, y, z, [lx, L + .04, 0], [lx + .02, .18, 0], lr, lr * .95), egg(x, y, z, [lx + .035, .115, .09], [.165 * ft, .125, .25 * ft]), .08), .012 - y); },
    cheek: [R[0] * .66, HY - R[1] * .42, .11, .07], face: Object.assign({ eyes: [[R[0] * E[0], HY + E[1]], [-R[0] * E[0], HY + E[1]]], eyeSize: R[0] * E[2], mouthY: HY - R[1] * .60, mouthSize: R[0] * .58, nose: .9, brow: [R[0] * E[0], HY + E[1] + R[0] * E[2] * 1.32, R[0] * .115] }, o.face ? o.face(q) : {}),
    paint: o.paint(q), gear(g) { if (o.gear) o.gear(g, q); }
  };
};
/* people people: hair is the body colour, skin is the belly colour */
const human = o => folk(Object.assign({}, o, { skin: 'c_belly', headAdd(d, x, y, z, rx, q) { const R = q.R; let h = melt(egg(x, y, z, [0, q.HY + .07, -.10], [R[0] * 1.10, R[1] * 1.09, R[2] * 1.06]), egg(x, y, z, [R[0] * .42, q.HY - R[1] * (o.long || .55), -.26], [R[0] * .60, R[1] * .74, R[2] * .5]), .16); if (o.wavy) h -= .022 * Math.sin(y * 17 + z * 6); d = melt(d, h, .03); d = melt(d, limb(x, y, z, [.02, q.HY + R[1] * .82, R[2] * .66], [R[0] * .88, q.HY + .02, R[2] * .50], .15, .08), .05); return o.hair ? o.hair(d, x, y, z, rx, q) : d; },
  paint(q) { return `
        float hl = ${nn(q.HY + q.R[1] * .56)} - 0.62 * pow(ax, 0.92); float sk = smoothstep(0.02, 0.10, o.z) * (1.0 - smoothstep(hl - 0.012, hl + 0.012, o.y)) * (1.0 - smoothstep(${nn(q.R[0] * .80)}, ${nn(q.R[0] * .845)}, ax)) * step(${nn(q.NC)}, o.y); c = mix(c, c_belly, sk);` + o.dress(q); } }));
const beast = o => Object.assign({
  neck: .92, hip: .42, shoulder: [.25, .62, .34], ear: [.36, 1.42, .34], leg: [.25, .52, -.42], min: [-1.05, -.06, -1.25], max: [1.05, 2.0, 1.22], wide: 1.05, hand: [.30, .30, .44], belly: [0, .66, .05, .5], k: { arm: .08, leg: .08, ear: .05, neck: .16, earFrom: 1.1 },
  head(x, y, z, rx) { let d = melt(egg(x, y, z, [0, 1.26, .42], [.45, .41, .39]), egg(x, y, z, [.18, 1.12, .50], [.30, .25, .32]), .16); d = melt(d, egg(x, y, z, [0, 1.07, .80], o.muz || [.22, .155, .17]), .12); return o.top ? o.top(d, x, y, z, rx) : d; },
  ears: o.lug || ((x, y, z) => melt(limb(x, y, z, [.36, 1.44, .34], [.62, 1.36, .30], .085, .10), egg(x, y, z, [.70, 1.28, .30], [.10, .15, .06]), .07)),
  torso(x, y, z) { let d = egg(x, y, z, [0, .72, -.10], o.fat || [.46, .40, .64]); if (o.wool) for (const [a, b, c, r] of [[.36, .92, -.10, .30], [.40, .68, .20, .28], [.40, .66, -.44, .30], [0, 1.05, -.34, .34], [.20, .92, -.62, .28], [0, 1.02, .06, .32], [0, .74, -.72, .24]]) d = melt(d, egg(x, y, z, [a, b, c], [r, r, r]), .05); return melt(d, o.tail ? o.tail(x, y, z) : limb(x, y, z, [0, .92, -.66], [0, 1.10, -.84], .075, .055), .06); },
  arms(x, y, z) { return limb(x, y, z, [.25, .62, .32], [.27, .10, .34], .098, .102); }, legs(x, y, z) { return Math.max(limb(x, y, z, [.25, .60, -.42], [.27, .10, -.43], .105, .102), .01 - y); },
  cheek: [.31, 1.13, .085, .055], face: { eyes: [[.195, 1.30], [-.195, 1.30]], eyeSize: .138, mouthY: .985, mouthSize: .28, nose: .9, brow: [.195, 1.495, .05] },
  paint: `
        float bl = sin(o.x * 5.3 + 1.1) * sin(o.y * 6.1 + 0.4) + sin(o.z * 5.7 + o.x * 2.0) * 0.8; c = mix(c, c_c5, smoothstep(0.62, 0.70, bl) * (1.0 - step(0.62, o.z) * step(0.9, o.y)));
        c = mix(c, c_belly, step(0.60, o.z) * (1.0 - smoothstep(0.92, 1.05, length(vec2(ax / 0.25, (o.y - 1.05) / 0.17))))); c = mix(c, c_earInner, smoothstep(0.52, 0.60, ax) * step(1.0, o.y) * smoothstep(0.30, 0.33, o.z)); c = mix(c, c_c6, 1.0 - smoothstep(0.13, 0.14, o.y));` + (o.ink || ''), gear: o.gear || (() => {})
}, o.set);
const horns = (g, hex, l) => { for (const s of [1, -1]) { const h = g.add(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(.15 * s, 1.60, .34), new THREE.Vector3(.20 * s, 1.60 + l, .30), new THREE.Vector3(.30 * s, 1.58 + l * .9, .10)), 10, .05, 10), g.matte(hex, .12), g.onHead); h.castShadow = true; } };
const collar = (g, hex, bell) => { const r = g.add(new THREE.TorusGeometry(.31, .045, 10, 30), g.matte(hex, .15), g.onBody); r.position.set(0, .94, .34); r.rotation.x = 1.05; if (bell) { const b = g.add(new THREE.SphereGeometry(.085, 14, 10), g.matte('#FFC94D', .35), g.onBody); b.position.set(0, .74, .66); g.add(new THREE.SphereGeometry(.026, 8, 6), g.matte('#1E2A4A'), g.onBody, false).position.set(0, .70, .73); } };
const beak = (g, hex, y, k, flat) => { const m = g.matte(hex, .15), b = new THREE.Group(); b.position.set(0, y, g.front(0, y) - .02); g.onHead.add(b); const mk = s => { const q = new THREE.Group(); b.add(q); const c = flat ? g.add(new THREE.SphereGeometry(.12, 16, 10).scale(1.25, .30, 1.35).translate(0, 0, .10), m, q, false) : g.add(new THREE.ConeGeometry(.08, .18, 18).rotateX(Math.PI / 2).translate(0, 0, .07), m, q, false); c.scale.setScalar(k); c.scale.y *= s > 0 ? .85 : .55; return q; }; g.parts.beakUp = mk(1); g.parts.beakLow = mk(-1); g.parts.beakLow.position.y = -.02; };
const rboxG = (w, h, d, r) => { const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r; s.absarc(a, b, r, 0, 1.5708); s.absarc(-a, b, r, 1.5708, 3.1416); s.absarc(-a, -b, r, 3.1416, 4.7124); s.absarc(a, -b, r, 4.7124, 6.2832); const k = Math.min(r * .5, d * .3); return new THREE.ExtrudeGeometry(s, { depth: d - 2 * k, bevelEnabled: true, bevelSize: k, bevelThickness: k, bevelOffset: -k, bevelSegments: 2, curveSegments: 4 }).translate(0, 0, -d / 2 + k); };
const roundEar = (x, y, z, q, a, b, r) => egg(x, y, z, [q.R[0] * a, q.HY + q.R[1] * b, -.05], [r, r, r * .55]);
const triEar = (x, y, z, q, h) => limb(x, y, z, [q.R[0] * .56, q.HY + q.R[1] * .72, -.03], [q.R[0] * .80, q.HY + q.R[1] * .72 + h, -.06], .17, .045);

Object.assign(SHAPES, {
  pip: Object.assign({}, SHAPES.ori, { /* the friend on the windowsill */
    head(x, y, z, rx) { let d = egg(x, y, z, [0, .64, 0], [.52, .48, .47]); d = melt(d, limb(rx, y, z, [-.02, 1.08, .02], [.08, 1.27, .06], .075, .035), .08); return melt(d, limb(rx, y, z, [-.05, 1.06, 0], [-.13, 1.20, -.02], .06, .03), .06); }, ears() { return 9; }, max: [.98, 1.52, .78],
    torso(x, y, z) { return melt(egg(x, y, z, [0, .42, -.02], [.44, .34, .42]), melt(limb(x, y, z, [0, .42, -.34], [0, .58, -.72], .09, .06), limb(x, y, z, [0, .40, -.34], [.14, .50, -.66], .07, .045), .05), .09); },
    cheek: [.36, .565, .08, .05], face: { eyes: [[.215, .72], [-.215, .72]], eyeSize: .165, mouthY: .49, mouthSize: .05, nose: 0, brow: [.215, .945, .05], beak: true },
    paint: `
        c = mix(c, c_belly, front * (1.0 - smoothstep(0.92, 1.05, length(vec2(ax / 0.34, (o.y - 0.38) / 0.27))))); c = mix(c, c_belly, front * step(0.5, o.y) * (1.0 - smoothstep(0.90, 1.05, length(vec2((ax - 0.20) / 0.23, (o.y - 0.70) / 0.23)))));
        c = mix(c, c_c5, smoothstep(0.60, 0.70, ax)); c = mix(c, c_accent, 1.0 - smoothstep(-0.62, -0.54, o.z)); c = mix(c, c_accent, 1.0 - smoothstep(0.10, 0.12, o.y)); c = mix(c, c_c5, smoothstep(1.12, 1.18, o.y));`,
    gear(g) { beak(g, '#FFC23D', .60, 1.05); } }),
  clara: folk({ L: .40, T: .72, w: [.40, .31], head: [.60, .50, .54], skirt: .50, hem: .24, eye: [.40, -.06, .29], top: .62, k: { neck: .06 },
    headAdd(d, x, y, z, rx, q) { let h = 9; for (const [a, b, c, r] of [[0, .46, -.02, .34], [.34, .40, .02, .27], [.56, .14, -.10, .24], [.18, .62, -.10, .26], [0, .30, -.36, .38], [.40, .02, -.34, .30], [.20, .46, .30, .19]]) h = melt(h, egg(x, y, z, [a, q.HY + b, c], [r, r, r]), .05); h -= .016 * Math.sin(x * 21) * Math.sin(y * 21) * Math.sin(z * 21); return melt(d, h, .03); },
    ears(x, y, z, q) { return 9; }, torsoAdd(d) { return d; }, k: { neck: .06 },
    paint: q => q.muzzle(.40, .24) + `
        float hr = max(smoothstep(${nn(q.HY + .235)}, ${nn(q.HY + .25)}, o.y + 0.05 * sin(o.x * 13.0)), max(smoothstep(0.06, 0.03, o.z) * step(${nn(q.HY - .30)}, o.y), smoothstep(0.545, 0.56, ax) * step(${nn(q.HY - .14)}, o.y))); c = mix(c, c_c6, hr);` + q.cloth('c_c5', 'c_c6', 'c_accent') + `
        float op = bd * front * (1.0 - smoothstep(0.0, 0.012, ax - 0.10 - max(0.0, o.y - 0.75) * 0.1)) * (1.0 - hnd); c = mix(c, c_belly, op); c = mix(c, c_accent, bd * front * step(0.62, o.y) * (1.0 - smoothstep(0.024, 0.032, length(vec2(ax - 0.16, fract(o.y * 5.5) / 5.5 - 0.09)))));
        c = mix(c, c_c6, bd * (1.0 - hnd) * (1.0 - smoothstep(0.58, 0.59, o.y)) * smoothstep(0.215, 0.225, o.y)); c = mix(c, c_belly, bd * (1.0 - smoothstep(0.32, 0.33, o.y)) * smoothstep(0.27, 0.28, o.y));`,
    gear(g, q) { const y = g.matte('#FFC94D', .14), p = g.matte('#FFFFFF', .2), b = new THREE.Group(); b.position.set(-.56, .60, .10); b.rotation.set(0, -.5, .06); g.onBody.add(b); g.add(rboxG(.50, .44, .20, .09), y, b); g.add(rboxG(.50, .20, .23, .08), g.matte('#F2A93B', .12), b).position.y = .13; for (const [x, r] of [[-.12, .12], [.04, -.06], [.15, .16]]) { const s = g.add(rboxG(.20, .30, .02, .01), p, b); s.position.set(x, .28, -.02); s.rotation.z = r; } const st = g.add(new THREE.TorusGeometry(.42, .024, 8, 40), y, g.onBody); st.position.set(-.10, .92, .02); st.scale.set(1, 1.08, .9); st.rotation.set(.1, .15, -.72); const pc = new THREE.Group(); pc.position.set(.55, q.HY + .16, .26); pc.rotation.set(1.2, .2, .5); g.onHead.add(pc); g.add(new THREE.CylinderGeometry(.026, .026, .38, 8), g.matte('#FF6B5B', .15), pc); g.add(new THREE.ConeGeometry(.027, .08, 8), g.matte('#FFF3D6', .15), pc).position.y = .23; } }),
  otto: folk({ L: .46, T: .78, w: [.66, .50], head: [.72, .56, .60], muz: [.30, .19, .20], ra: .15, lr: .19, foot: 1.2, eye: [.38, -.02, .21], wide: 1.3, top: .3, back: 1.35, arm: 1.15,
    ears(x, y, z, q) { return melt(limb(x, y, z, [.56, q.HY + .34, -.02], [.80, q.HY + .30, -.02], .14, .17), egg(x, y, z, [.86, q.HY + .13, 0], [.165, .22, .13]), .12); }, torsoAdd(d, x, y, z) { return melt(melt(d, limb(x, y, z, [0, .62, -.5], [0, .30, -.92], .12, .10), .10), limb(x, y, z, [0, .30, -.92], [0, .58, -1.18], .10, .12), .06); },
    paint: q => q.muzzle(.50, .27) + q.cloth('diffuse', 'diffuse', 'c_c6') + `
        float ap = bd * front * (1.0 - smoothstep(0.98, 1.0, sup(vec2(ax / 0.50, (o.y - 0.72) / 0.42), 3.2))); c = mix(c, c_belly, bd * front * (1.0 - smoothstep(0.96, 1.04, length(vec2(ax / 0.44, (o.y - 0.82) / 0.42))))); c = mix(c, c_c5, ap); c = mix(c, c_shade, 0.28 * ap * front * (1.0 - smoothstep(0.0, 0.012, abs(sup(vec2(ax / 0.24, (o.y - 0.62) / 0.13), 6.0) - 1.0) * 0.12)));
        c = mix(c, c_accent, bd * smoothstep(${nn(q.NC - .09)}, ${nn(q.NC - .08)}, o.y)); float fl = min(length((o.xy - vec2(0.34, ${nn(q.HY - .10)})) / vec2(0.10, 0.07)), min(length((o.xy - vec2(-0.20, 1.02)) / vec2(0.13, 0.09)), length((o.xy - vec2(-0.46, ${nn(q.HY + .16)})) / vec2(0.08, 0.06)))); c = mix(c, c_c5, front * 0.75 * (1.0 - smoothstep(0.7, 1.15, fl))); c = mix(c, c_c6, 1.0 - smoothstep(-1.08, -0.98, o.z)); c = mix(c, c_earInner, smoothstep(0.76, 0.82, ax) * step(${nn(q.HY - .1)}, o.y) * front);`,
    gear(g, q) { const w = g.matte('#FFFFFF', .16), h = new THREE.Group(); h.position.set(.04, q.HY + .46, -.02); h.rotation.set(-.05, 0, -.13); g.onHead.add(h); g.add(new THREE.CylinderGeometry(.44, .42, .36, 36).translate(0, .14, 0), w, h); g.add(blob(44, 20, (u, v) => { const p = v * Math.PI, r = Math.pow(Math.sin(p), .7) * (.60 + .05 * Math.cos(u * 6)); return [Math.sin(u) * r + .10 * v, .54 - Math.cos(p) * .30, Math.cos(u) * r]; }), w, h); } }),
  gus: folk({ L: .56, T: 1.02, w: [.35, .28], head: [.50, .44, .46], muz: [.21, .14, .15], arm: 1.75, ra: .098, lr: .13, eye: [.42, .0, .23], up: .92, back: .8, side: .3, top: .3,
    headAdd(d, x, y, z, rx, q) { return melt(melt(d, limb(rx, y, z, [0, q.HY + .40, .06], [.16, q.HY + .52, .16], .09, .05), .08), limb(rx, y, z, [-.06, q.HY + .40, .02], [-.18, q.HY + .50, .08], .08, .045), .06); },
    paint: q => `
        c = mix(c, c_belly, front * step(${nn(q.NC)}, o.y) * (1.0 - smoothstep(0.94, 1.03, sup(vec2(ax / 0.42, (o.y - ${nn(q.HY - .06)}) / 0.30), 2.3)))); vec2 e = vec2(ax - 0.24, o.y - ${nn(q.HY - .02)}); e = vec2(e.x * 0.9 + e.y * 0.43, e.y * 0.9 - e.x * 0.43); c = mix(c, c_c6, front * step(${nn(q.NC)}, o.y) * (1.0 - smoothstep(0.9, 1.05, length(e / vec2(0.215, 0.135)))));` + q.cloth('diffuse', 'diffuse', 'diffuse') + `
        float vs = bd * smoothstep(${nn(q.L + .16)}, ${nn(q.L + .17)}, o.y) * (1.0 - smoothstep(0.335, 0.35, ax)); float gp = front * (1.0 - smoothstep(0.0, 0.012, ax - 0.03 - max(0.0, o.y - ${nn(q.L + .55)}) * 0.40)); c = mix(c, c_belly, bd * front * (1.0 - smoothstep(0.9, 1.05, length(vec2(ax / 0.24, (o.y - ${nn(q.L + .45)}) / 0.5))))); c = mix(c, c_accent, vs * (1.0 - gp)); c = mix(c, c_c5, vs * (1.0 - gp) * (1.0 - smoothstep(${nn(q.L + .215)}, ${nn(q.L + .225)}, o.y))); c = mix(c, c_c6, smoothstep(${nn(q.hx + .06)}, ${nn(q.hx + .09)}, ax) * bd * 0.7);`,
    gear(g, q) { const y = q.L + .70, z = g.front(.17, y); const b = g.add(rboxG(.19, .11, .03, .03), g.matte('#FFFFFF', .2), g.onBody, false); b.position.set(.17, y, z + .012); b.rotation.y = .4; g.add(new THREE.SphereGeometry(.032, 10, 8).scale(1, 1, .4), g.matte('#5CBF6A', .2), g.onBody, false).position.set(.13, y, z + .045); } }),
  pickett: folk({ L: .58, T: .94, w: [.36, .36], head: [.54, .46, .50], muz: [.19, .13, .30], fwd: .7, eye: [.42, .0, .22], ra: .095, lr: .12, up: .9, back: .9, top: .55,
    ears: (x, y, z, q) => triEar(x, y, z, q, .34), headAdd(d, x, y, z, rx, q) { return melt(d, limb(x, y, z, [.44, q.HY - .14, .02], [.72, q.HY - .24, -.04], .15, .045), .10); },
    face: q => ({ mouthSize: .52, mouthY: q.HY - .285 }),
    paint: q => `
        float ln = ${nn(q.HY - .10)} + 0.35 * ax * ax * 2.0; c = mix(c, c_belly, step(-0.02, o.z) * step(${nn(q.NC)}, o.y) * (1.0 - smoothstep(ln, ln + 0.03, o.y))); c = mix(c, c_c6, step(${nn(q.HY + .60)}, o.y)); c = mix(c, c_earInner, front * step(${nn(q.HY + .34)}, o.y) * (1.0 - smoothstep(0.06, 0.09, abs(ax - 0.36))) * step(o.y, ${nn(q.HY + .60)}) * 0.0);` + q.cloth('c_c5', 'c_c5', 'c_c6') + `
        float lp = bd * front * (1.0 - smoothstep(0.0, 0.012, ax - max(0.0, o.y - 0.86) * 0.30)); c = mix(c, c_belly, lp * step(0.86, o.y)); float sl = abs((o.x * 0.62 + (o.y - 1.10) * 0.78)); float ss = bd * (1.0 - hnd) * step(${nn(q.L)}, o.y) * step(ax, 0.40); c = mix(c, c_accent, ss * (1.0 - smoothstep(0.085, 0.095, sl))); c = mix(c, c_belly, ss * smoothstep(0.066, 0.070, sl) * (1.0 - smoothstep(0.078, 0.082, sl))); c = mix(c, c_belly, bd * hnd);`,
    gear(g, q) { const k = g.matte('#2C3260', .1), a = g.matte('#E8405A', .15), h = new THREE.Group(); h.position.set(0, q.HY + .36, -.02); h.rotation.x = -.08; g.onHead.add(h); g.add(new THREE.CylinderGeometry(.37, .31, .74, 36).translate(0, .40, 0), k, h); g.add(new THREE.CylinderGeometry(.325, .315, .12, 36).translate(0, .11, 0), a, h); g.add(new THREE.TorusGeometry(.42, .055, 10, 40).rotateX(Math.PI / 2).scale(1, .7, 1), k, h).position.y = .04;
      const r = g.add(starShape(.10, .05), g.matte('#FFC94D', .35), g.onBody); r.position.set(-.20, 1.22, g.front(-.20, 1.22) + .01); const fan = new THREE.Group(); fan.position.set(0, .86, -.36); fan.rotation.x = -.16; fan.scale.setScalar(1.25); g.onBody.add(fan); g.parts.fan = fan; const f1 = lin('#FFE08A'), f2 = lin('#28B0A0'), f3 = lin('#3D6FD9'), geo = merge([[blob(14, 12, (u, t) => { const w = .16 * Math.pow(Math.sin(Math.PI * Math.pow(t, .62)), .9) + .012; return [Math.sin(u) * w, t * 1.25, Math.cos(u) * .026]; }), (x, y) => { const d = Math.hypot(x, (y - .97) * .85); return d < .05 ? lin('#1E2A4A') : d < .09 ? f3 : d < .13 ? f1 : f2.clone().lerp(f1, 1 - smooth(.1, .7, y)); }]]), fm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6 }); for (let i = 0; i < 9; i++) { const m = g.add(geo, fm, fan); m.userData.a = (i - 4) / 4; m.position.z = -Math.abs(i - 4) * .012 - (i % 2) * .02; } } }),
  grandpa: folk({ L: .34, T: .66, w: [.38, .28], head: [.52, .46, .46], muz: [.19, .13, .17], up: .80, eye: [.40, .0, .22], back: .9, top: .4,
    ears: (x, y, z, q) => egg(x, y, z, [.52, q.HY + .12, -.05], [.16, .17, .09]), headAdd(d, x, y, z, rx, q) { d = melt(d, egg(x, y, z, [0, q.HY - .36, .36], [.17, .20, .13]), .06); return melt(d, limb(rx, y, z, [-.02, q.HY + .42, .02], [.10, q.HY + .56, .06], .08, .035), .08); },
    paint: q => q.muzzle(.38, .22) + `
        c = mix(c, c_c6, front * step(${nn(q.NC)}, o.y) * (1.0 - smoothstep(0.90, 1.02, length(vec2((ax - 0.21) / 0.20, (o.y - ${nn(q.HY)}) / 0.20))))); c = mix(c, c_c5, step(0.20, o.z) * (1.0 - smoothstep(0.85, 1.05, length((o - vec3(0.0, ${nn(q.HY - .42)}, 0.40)) / vec3(0.19, 0.17, 0.2)))) ); c = mix(c, c_c5, smoothstep(${nn(q.HY + .42)}, ${nn(q.HY + .46)}, o.y)); for (int i = 0; i < 2; i++) c = mix(c, c_c6, 0.45 * front * step(ax, 0.17) * (1.0 - smoothstep(0.004, 0.012, abs(o.y - ${nn(q.HY + .27)} - float(i) * 0.05 - 0.02 * cos(o.x * 12.0)))));` + q.cloth('c_accent', 'c_c6', 'diffuse') + `
        c = mix(c, c_belly, bd * front * (1.0 - smoothstep(0.0, 0.012, ax - max(0.0, o.y - 0.52) * 0.34)) * (1.0 - hnd)); c = mix(c, c_shade, bd * front * 0.5 * (1.0 - smoothstep(0.018, 0.026, length(vec2(o.x - 0.05, fract(o.y * 7.0) / 7.0 - 0.07)))) * step(${nn(q.L)}, o.y) * step(o.y, 0.62));`,
    gear(g, q) { const f = g.matte('#7A4F3A', .12), gl = new THREE.MeshStandardMaterial({ color: '#CFEBFF', transparent: true, opacity: .16, roughness: .05, depthWrite: false }); for (const s of [1, -1]) { const x = .21 * s, r = g.add(new THREE.TorusGeometry(.17, .034, 10, 32), f, g.onHead, false); r.position.set(x, q.HY, g.front(x, q.HY) + .075); r.rotation.y = .22 * s; const l = g.add(new THREE.CircleGeometry(.165, 24), gl, g.onHead, false); l.position.copy(r.position); l.rotation.y = r.rotation.y; l.renderOrder = 6; } const st = new THREE.Group(); st.position.set(q.hx + .03, q.hy, .16); g.onHand[0].add(st); g.add(new THREE.CylinderGeometry(.032, .032, .86, 10).translate(0, -.20, 0), f, st); g.add(new THREE.TorusGeometry(.10, .034, 10, 20, Math.PI).translate(-.10, .22, 0), f, st); } }),
  rosie: folk({ L: .44, T: .62, w: [.36, .28], head: [.60, .50, .54], skirt: .46, hem: .36, eye: [.40, -.05, .29], top: 1.35, ear: q => [.24, q.HY + .42, 0], k: { ear: .05 },
    ears(x, y, z, q) { return melt(limb(x, y, z, [.24, q.HY + .42, -.02], [.34, q.HY + 1.16, -.05], .10, .065), egg(x, y, z, [.36, q.HY + 1.32, -.05], [.165, .20, .165]), .05); }, headAdd(d, x, y, z, rx, q) { return melt(d, melt(limb(rx, y, z, [-.30, q.HY + .36, .30], [.20, q.HY + .44, .40], .15, .11), limb(rx, y, z, [.20, q.HY + .44, .40], [.50, q.HY + .20, .36], .11, .05), .08), .06); },
    paint: q => q.muzzle(.44, .25) + `
        float mt = smoothstep(${nn(q.HY + 1.13)}, ${nn(q.HY + 1.15)}, o.y); c = mix(c, c_c6, mt); c = mix(c, c_shade, mt * 0.55 * step(0.5, fract((o.x + o.y) * 14.0)) ); c = mix(c, c_accent, (1.0 - smoothstep(0.02, 0.03, abs(o.y - ${nn(q.HY + 1.12)})))); ` + q.cloth('c_c5', 'diffuse', 'c_c6') + `
        float st = length(vec2(fract(o.x * 6.0 + floor(o.y * 7.0) * 0.5) - 0.5, fract(o.y * 7.0) - 0.5)); c = mix(c, c_accent, bd * (1.0 - hnd) * step(0.36, o.y) * (1.0 - smoothstep(0.10, 0.16, st)));`,
    gear(g, q) { const m = new THREE.MeshStandardMaterial({ color: lin('#FFD45C'), roughness: .25, metalness: .25, emissive: lin('#FFC23D'), emissiveIntensity: .3 }), t = g.add(new THREE.TorusGeometry(.32, .085, 12, 36).rotateX(Math.PI / 2), m, g.onBody); t.position.set(0, q.NK - .07, .02); for (const [x, r, l] of [[.18, .25, .44], [.27, .5, .34]]) { const p = new THREE.Group(); p.position.set(x, q.NK - .10, .30); p.rotation.z = r; g.onBody.add(p); g.add(rboxG(.13, l, .05, .04).translate(0, -l / 2, 0), m, p); g.tails.push({ g: p, r }); } } }),
  dex: folk({ L: .38, T: .76, w: [.58, .50], head: [.66, .50, .56], up: .78, ra: .125, lr: .18, foot: 1.15, arm: 1.05, arms4: true, eye: [.40, .02, .25], wide: 1.25, top: .55,
    headAdd(d, x, y, z, rx, q) { for (const [a, h, t] of [[0, .62, .1], [.18, .50, .06], [.34, .34, .02]]) d = melt(d, limb(x, y, z, [a * .8, q.HY + .36, t], [a * 1.25, q.HY + h, t - .12], .11, .05), .07); return d; }, ears: (x, y, z, q) => roundEar(x, y, z, q, 1.02, .10, .15),
    paint: q => q.muzzle(.48, .26) + `
        c = mix(c, c_accent, smoothstep(${nn(q.HY + .44)}, ${nn(q.HY + .52)}, o.y));` + q.cloth('diffuse', 'c_c6', 'c_accent') + `
        c = mix(c, c_belly, bd * front * (1.0 - smoothstep(0.94, 1.04, length(vec2(ax / 0.36, (o.y - 0.72) / 0.34))))); float vs = bd * (1.0 - smoothstep(0.545, 0.56, ax)) * step(0.36, o.y); float op = front * (1.0 - smoothstep(0.30, 0.312, ax + 0.0)); c = mix(c, c_c5, vs * (1.0 - op)); c = mix(c, c_accent, bd * (1.0 - smoothstep(0.02, 0.028, abs(ax - ${nn(q.hx - .13)}))) );`,
    gear(g, q) { const w = g.matte('#F0C27B', .12); for (const i of [0, 1]) { const s = i ? -1 : 1, st = new THREE.Group(); st.position.set((q.hx + .04) * s, q.hy + .04, .16); st.rotation.set(.9, 0, -.35 * s); g.onHand[i].add(st); g.add(new THREE.CylinderGeometry(.022, .03, .62, 8).translate(0, .22, 0), w, st); g.add(new THREE.SphereGeometry(.05, 10, 8), w, st).position.y = .54; } } }),
  benny: folk({ L: .30, T: .52, w: [.50, .38], head: [.70, .56, .62], up: .74, eye: [.36, .06, .25], ra: .10, lr: .14, wide: 1.1, top: .35, headAdd(d, x, y, z, rx, q) { d = melt(d, egg(x, y, z, [.40, q.HY - .20, .26], [.34, .29, .34]), .10); return melt(d, limb(rx, y, z, [0, q.HY + .50, 0], [.10, q.HY + .72, .04], .09, .04), .08); }, ears: (x, y, z, q) => roundEar(x, y, z, q, .72, .78, .17),
    face: q => ({ mouthY: q.HY - .25, mouthSize: .30, nose: .7 }),
    paint: q => `
        c = mix(c, c_belly, front * step(${nn(q.NC)}, o.y) * (1.0 - smoothstep(0.92, 1.04, length(vec2((ax - 0.36) / 0.30, (o.y - ${nn(q.HY - .20)}) / 0.27))))); c = mix(c, c_belly, front * step(${nn(q.NC)}, o.y) * (1.0 - smoothstep(0.9, 1.05, length(vec2(ax / 0.24, (o.y - ${nn(q.HY - .22)}) / 0.18))))); c = mix(c, c_earInner, front * step(${nn(q.HY + .3)}, o.y) * (1.0 - smoothstep(0.08, 0.10, length(vec2(ax - 0.50, o.y - ${nn(q.HY + .44)})))));` + q.cloth('c_c5', 'c_c6', 'c_accent') + `
        c = mix(c, c_accent, bd * (1.0 - hnd) * front * (1.0 - smoothstep(0.012, 0.02, abs(o.y - 0.62))) * step(ax, 0.40)); c = mix(c, c_accent, bd * front * (1.0 - smoothstep(0.03, 0.038, length(vec2(ax - 0.13, fract(o.y * 5.2) / 5.2 - 0.1)))));`,
    gear(g, q) { const m = new THREE.MeshStandardMaterial({ color: lin('#FFC23D'), roughness: .22, metalness: .35, emissive: lin('#FFB02E'), emissiveIntensity: .25, side: THREE.DoubleSide }), h = new THREE.Group(); h.position.set(q.hx + .02, q.hy + .02, .22); h.rotation.set(-.25, -.35, .1); g.onHand[0].add(h); g.add(new THREE.LatheGeometry([[.25, .50], [.15, .38], [.055, .22], [.04, -.05], [.04, -.30], [.065, -.33]].map(p => new THREE.Vector2(p[0], p[1])), 26).rotateX(Math.PI / 2), m, h); const t = g.add(new THREE.TorusGeometry(.13, .035, 10, 26).scale(1, 1, 1).rotateY(Math.PI / 2), m, h); t.position.set(0, -.10, -.02); } }),
  nell: human({ L: .46, T: .56, w: [.34, .27], head: [.60, .51, .55], wavy: true, long: .60, top: .25, eye: [.39, -.10, .285], back: .9, face: q => ({ nose: .32, mouthSize: .30, mouthY: q.HY - .30 }),
    dress: q => q.cloth('c_belly', 'c_c6', 'c_accent') + `
        c = mix(c, mix(c_c5, vec3(1.0, 0.94, 0.82), smoothstep(-0.02, 0.02, sin(o.y * 46.0) * 0.1)), bd * (1.0 - hnd) * step(${nn(q.L)}, o.y)); c = mix(c, vec3(1.0, 0.94, 0.82), 1.0 - smoothstep(0.05, 0.06, o.y));`,
    gear(g, q) { const m = g.matte('#4FA870', .12), d = g.matte('#3A8458', .1), b = new THREE.Group(); b.position.set(0, .82, -.40); g.onBody.add(b); g.add(rboxG(.66, .70, .34, .16), m, b); g.add(rboxG(.46, .30, .12, .08), d, b).position.set(0, -.14, -.20); g.add(new THREE.SphereGeometry(.34, 20, 10, 0, 6.3, 0, 1.4).scale(.95, .5, .55), d, b).position.y = .26; [['#FF6B5B', -.18, .16], ['#FFC94D', .02, .20], ['#3BA7F5', .20, .12], ['#FF8FB8', -.10, -.10], ['#FFFFFF', .12, -.16]].forEach(([c, x, y]) => { const k = g.add(new THREE.CylinderGeometry(.065, .065, .03, 18).rotateX(Math.PI / 2), g.matte(c, .2), b, false); k.position.set(x, y, y > 0 ? -.18 : -.27); }); for (const s of [1, -1]) { const st = g.add(new THREE.TorusGeometry(.215, .038, 8, 26, Math.PI * 1.15), m, g.onBody); st.position.set(.21 * s, .80, .03); st.rotation.set(0, Math.PI / 2, 0); st.scale.set(1.30, 1.05, 1); } const cl = g.add(rboxG(.17, .06, .04, .028), g.matte('#FFC94D', .3), g.onHead, false); cl.position.set(.36, q.HY + .23, .46); cl.rotation.set(-.3, .6, -.7); } }),
  hattie: human({ L: .44, T: .70, w: [.52, .40], head: [.58, .50, .54], long: .28, top: .3, ra: .12, lr: .17, foot: 1.15, wide: 1.15, eye: [.38, -.07, .24], hair(d, x, y, z, rx, q) { return melt(d, egg(x, y, z, [0, q.HY - .10, -.66], [.21, .20, .19]), .05); }, face: q => ({ nose: .55, mouthSize: .36, mouthY: q.HY - .29 }),
    dress: q => q.cloth('c_belly', 'c_c5', 'c_c6', .0) + `
        float chk = 0.5 * step(0.5, fract(o.x * 6.5)) + 0.5 * step(0.5, fract(o.y * 6.5)); float sh = bd * (1.0 - hnd) * step(${nn(q.L)}, o.y); c = mix(c, mix(vec3(1.0, 0.92, 0.80), c_accent, 0.25 + chk * 0.75), sh); float bib = sh * front * (1.0 - smoothstep(0.27, 0.28, ax)) * (1.0 - smoothstep(0.93, 0.94, o.y)); float st = sh * (1.0 - smoothstep(0.045, 0.055, abs(ax - 0.23))); float wt = sh * (1.0 - smoothstep(0.66, 0.67, o.y)) * (1.0 - step(0.55, ax)); c = mix(c, c_c5, max(max(bib, st), wt)); c = mix(c, c_shade, bib * 0.4 * (1.0 - smoothstep(0.0, 0.012, abs(sup(vec2(ax / 0.14, (o.y - 0.78) / 0.09), 6.0) - 1.0) * 0.12))); c = mix(c, c_c6 * 0.7, (1.0 - smoothstep(0.30, 0.31, o.y))); c = mix(c, vec3(0.32, 0.17, 0.08), (1.0 - smoothstep(0.07, 0.13, o.y + 0.03 * sin(o.x * 24.0 + o.z * 19.0))) * 0.8);`,
    gear(g, q) { const m = g.matte('#F2CC74', .14), h = new THREE.Group(); h.position.set(0, q.HY + .30, -.04); h.rotation.x = -.16; g.onHead.add(h); g.add(blob(48, 14, (a, t) => { const r = t < .5 ? lerp(.02, .50, Math.sin(t * Math.PI)) : lerp(.50, 1.02, (t - .5) * 2), y = t < .5 ? .40 * Math.cos(t * Math.PI) : -.07 * Math.sin((t - .5) * 5) + .03 * Math.sin(a * 3) * (t - .5) * 2; return [Math.sin(a) * r, y, Math.cos(a) * r]; }), new THREE.MeshStandardMaterial({ color: lin('#F2CC74'), roughness: .9, side: THREE.DoubleSide, emissive: lin('#F2CC74'), emissiveIntensity: .12 }), h); g.add(new THREE.TorusGeometry(.485, .05, 8, 40).rotateX(Math.PI / 2), g.matte('#E8503F', .15), h).position.y = .06; for (const s of [1, -1]) g.add(new THREE.SphereGeometry(.036, 10, 8), g.matte('#FFC94D', .3), g.onBody).position.set(.23 * s, .92, g.front(.23, .92) + .01); } }),
  goat: beast({ gear(g) { horns(g, '#E9DCC0', .28); const b = g.add(blob(12, 10, (a, t) => { const r = .075 * Math.sin(Math.PI * Math.pow(1 - t, .7)); return [Math.sin(a) * r, -t * .26, Math.cos(a) * r]; }), g.matte('#FFF6E4', .15), g.onHead); b.position.set(0, .96, .80); collar(g, '#3BA7F5'); } }),
  pudding: beast({ fat: [.38, .34, .46], muz: [.19, .13, .14], lug: (x, y, z) => melt(limb(x, y, z, [.36, 1.42, .36], [.60, 1.26, .36], .085, .11), egg(x, y, z, [.67, 1.08, .37], [.115, .20, .07]), .08), top: (d, x, y, z, rx) => melt(d, limb(rx, y, z, [0, 1.62, .44], [.09, 1.76, .52], .09, .04), .08), ink: `
        c = mix(c, c_accent, step(0.7, o.z) * (1.0 - smoothstep(0.75, 1.1, length(vec2(ax / 0.10, (o.y - 1.12) / 0.06)))));`, gear(g) { collar(g, '#FF6B5B', true); }, set: { leg: [.22, .52, -.30], legs(x, y, z) { return Math.max(limb(x, y, z, [.21, .56, -.30], [.23, .10, -.31], .095, .10), .01 - y); }, face: { eyes: [[.205, 1.27], [-.205, 1.27]], eyeSize: .168, mouthY: 1.0, mouthSize: .24, nose: 0, brow: [.205, 1.50, .05] } } }),
  cow: beast({ fat: [.56, .47, .72], muz: [.29, .18, .17], tail: (x, y, z) => melt(limb(x, y, z, [0, .98, -.76], [0, .60, -.98], .05, .04), egg(x, y, z, [0, .50, -1.0], [.08, .13, .08]), .05), ink: `
        c = mix(c, vec3(0.25, 0.07, 0.08), step(0.7, o.z) * (1.0 - smoothstep(0.024, 0.034, length(vec2((ax - 0.10) * 0.9, o.y - 1.13)))));`, set: { face: { eyes: [[.205, 1.32], [-.205, 1.32]], eyeSize: .135, mouthY: .975, mouthSize: .30, nose: 0, brow: [.205, 1.51, .05] } }, gear(g) { horns(g, '#FFF3D6', .16); collar(g, '#FF6B5B', true); } }),
  pig: beast({ fat: [.54, .47, .66], muz: [.19, .155, .20], lug: (x, y, z) => melt(limb(x, y, z, [.28, 1.56, .36], [.44, 1.74, .40], .12, .05), egg(x, y, z, [.46, 1.66, .46], [.07, .09, .06]), .05), tail: (x, y, z) => { const t = clamp((-.72 - z) / .22, 0, 1); return Math.hypot(x - .07 * Math.sin(t * 9), y - .86 - .07 * Math.cos(t * 9), Math.max(0, Math.abs(z + .82) - .12)) - .035; }, ink: `
        c = mix(c, c_belly, step(0.84, o.z) * (1.0 - smoothstep(0.95, 1.02, length(vec2(ax / 0.19, (o.y - 1.07) / 0.155))))); c = mix(c, c_c6, step(0.84, o.z) * (1.0 - smoothstep(0.85, 1.1, length(vec2((ax - 0.065) / 0.030, (o.y - 1.08) / 0.045)))));`, set: { face: { eyes: [[.21, 1.31], [-.21, 1.31]], eyeSize: .128, mouthY: .90, mouthSize: .26, nose: 0, brow: [.21, 1.49, .05] } } }),
  sheep: beast({ wool: true, fat: [.52, .44, .62], top: (d, x, y, z) => melt(d, melt(egg(x, y, z, [0, 1.58, .30], [.30, .22, .28]), egg(x, y, z, [.24, 1.50, .24], [.22, .20, .24]), .05), .03), ink: `
        float wl = max(smoothstep(1.44, 1.47, o.y + 0.03 * sin(o.x * 22.0)), max(1.0 - smoothstep(0.02, 0.05, o.z), step(o.y, 0.96)) * step(0.34, o.y)); c = mix(c_belly, c, wl); c = mix(c, c_c6, 1.0 - smoothstep(0.11, 0.12, o.y));` }),
  duck: Object.assign({}, SHAPES.ori, { max: [.98, 1.62, .95], head(x, y, z, rx) { let d = egg(x, y, z, [0, .90, .10], [.36, .34, .34]); d = melt(d, limb(x, y, z, [0, .5, .06], [0, .78, .09], .22, .20), .10); return melt(d, limb(rx, y, z, [0, 1.22, .06], [.06, 1.35, -.02], .05, .025), .06); }, ears() { return 9; }, neck: .62, torso(x, y, z) { return melt(egg(x, y, z, [0, .42, -.06], [.44, .33, .54]), limb(x, y, z, [0, .48, -.48], [0, .72, -.74], .14, .05), .12); },
    cheek: [.26, .84, .07, .045], face: { eyes: [[.165, .97], [-.165, .97]], eyeSize: .112, mouthY: .78, mouthSize: .05, nose: 0, brow: [.165, 1.13, .04], beak: true }, paint: `
        c = mix(c, c_c5, 1.0 - smoothstep(0.42, 0.62, o.y)); c = mix(c, c_accent, 1.0 - smoothstep(0.10, 0.12, o.y));`, gear(g) { beak(g, '#FF9A3D', .84, 1.1, true); } }),
  hen: Object.assign({}, SHAPES.ori, { max: [.98, 1.6, .85], neck: .60, head(x, y, z) { let d = melt(egg(x, y, z, [0, .92, .06], [.34, .33, .32]), limb(x, y, z, [0, .5, 0], [0, .80, .04], .28, .22), .10); return d; }, ears(x, y, z) { return melt(melt(egg(x, y, z, [0, 1.27, .16], [.055, .10, .10]), egg(x, y, z, [0, 1.31, .02], [.055, .13, .11]), .04), egg(x, y, z, [0, 1.25, -.12], [.055, .10, .10]), .04); }, ear: [0, 1.2, 0], torso(x, y, z) { return melt(egg(x, y, z, [0, .45, -.02], [.46, .36, .50]), melt(limb(x, y, z, [0, .56, -.42], [0, .98, -.70], .15, .07), limb(x, y, z, [.06, .52, -.42], [.20, .86, -.74], .12, .06), .06), .12); },
    cheek: [.25, .86, .06, .04], face: { eyes: [[.155, .98], [-.155, .98]], eyeSize: .102, mouthY: .78, mouthSize: .05, nose: 0, brow: [.155, 1.12, .036], beak: true }, paint: `
        float sp = length(vec2(fract(atan(o.x, o.z) * 3.0 + 0.5 * floor(o.y * 8.0)) - 0.5, fract(o.y * 8.0) - 0.5)); c = mix(c, c_c5, (1.0 - smoothstep(0.18, 0.26, sp)) * step(o.y, 0.66) * step(0.14, o.y)); c = mix(c, c_accent, smoothstep(1.20, 1.215, o.y) * step(-0.24, o.z)); c = mix(c, c_c6, 1.0 - smoothstep(0.10, 0.12, o.y)); c = mix(c, c_c5, 1.0 - smoothstep(-0.70, -0.60, o.z));`, gear(g) { beak(g, '#FFB02E', .88, .8); for (const s of [1, -1]) g.add(new THREE.SphereGeometry(.052, 12, 8).scale(.7, 1.3, .7), g.matte('#E8405A', .2), g.onHead, false).position.set(.035 * s, .76, .40); } }),
  marco: folk({ L: .74, T: .78, w: [.34, .26], head: [.46, .40, .44], muz: [.21, .15, .20], up: 2.25, eye: [.44, .04, .25], ra: .085, lr: .105, arm: 1.2, back: .8, top: .45, cell: .062,
    headAdd(d, x, y, z, rx, q) { d = melt(d, limb(x, y, z, [0, q.NK - .12, 0], [0, q.HY - .20, 0], .17, .15), .10); return melt(d, melt(limb(x, y, z, [.14, q.HY + .30, 0], [.18, q.HY + .56, -.02], .045, .04), egg(x, y, z, [.185, q.HY + .60, -.02], [.075, .075, .075]), .03), .04); }, ears: (x, y, z, q) => limb(x, y, z, [.36, q.HY + .16, -.04], [.66, q.HY + .10, -.08], .095, .055),
    paint: q => `
        vec3 g3 = vec3(o.x, o.y, o.z) * 5.2; vec3 ci = floor(g3), cf = fract(g3) - 0.5; float id = fract(sin(dot(ci, vec3(12.99, 78.23, 37.72))) * 43758.5); float sp = (1.0 - smoothstep(0.30, 0.38, length(cf + 0.12 * vec3(id - 0.5, fract(id * 7.0) - 0.5, 0.0)))) * step(0.35, id); vec3 pc = id < 0.52 ? c_c6 : id < 0.68 ? c_accent : id < 0.84 ? c_c5 : vec3(0.05, 0.38, 0.92); c = mix(c, pc, sp * (1.0 - front * step(${nn(q.HY - .32)}, o.y)));` + q.muzzle(.30, .20) + `
        c = mix(c, c_c6, smoothstep(${nn(q.HY + .54)}, ${nn(q.HY + .56)}, o.y)); c = mix(c, vec3(0.05, 0.38, 0.92), step(0.4, o.z) * (1.0 - smoothstep(0.045, 0.055, length(o.xy - vec2(0.05, ${nn(q.HY - .06)})))));
        float ap = step(o.y, ${nn(q.NK - .14)}) * step(${nn(q.L - .16)}, o.y) * (1.0 - smoothstep(0.30, 0.312, ax)) * smoothstep(-0.02, 0.02, o.z); c = mix(c, vec3(1.0, 0.96, 0.88), ap); float dr = min(min(length((o.xy - vec2(0.12, 1.02)) / vec2(0.07, 0.06)), length((o.xy - vec2(-0.15, 0.86)) / vec2(0.05, 0.07))), length((o.xy - vec2(-0.08, 1.16)) / vec2(0.045, 0.04))); c = mix(c, c_accent, ap * (1.0 - smoothstep(0.9, 1.1, dr))); float d2 = min(length((o.xy - vec2(0.17, 0.80)) / vec2(0.05, 0.05)), length((o.xy - vec2(0.0, 0.94)) / vec2(0.035, 0.05))); c = mix(c, c_c5, ap * (1.0 - smoothstep(0.9, 1.1, d2))); c = mix(c, c_c6, 1.0 - smoothstep(0.15, 0.16, o.y));`,
    gear(g, q) { const h = new THREE.Group(); h.position.set(-.05, q.HY + .33, -.02); h.rotation.z = .22; g.onHead.add(h); g.add(blob(28, 12, (a, t) => { const p = t * Math.PI; return [Math.sin(a) * Math.sin(p) * .40, -Math.cos(p) * .10, Math.cos(a) * Math.sin(p) * .38]; }), g.matte('#E8405A', .14), h); g.add(new THREE.CylinderGeometry(.014, .02, .10, 6), g.matte('#E8405A'), h, false).position.y = .13; const b = new THREE.Group(); b.position.set(q.hx + .02, q.hy, .16); b.rotation.set(.8, 0, -.2); g.onHand[0].add(b); g.add(new THREE.CylinderGeometry(.018, .026, .5, 8).translate(0, .12, 0), g.matte('#D9A066'), b); g.add(new THREE.SphereGeometry(.05, 10, 8).scale(.8, 1.7, .8), g.matte('#3BA7F5', .2), b).position.y = .42; } }),
  tess: folk({ L: .40, T: .50, w: [.31, .25], head: [.57, .49, .52], eye: [.40, -.02, .29], ra: .088, lr: .115, back: 1.35, top: .75, side: .4, wide: .9,
    ears: (x, y, z, q) => triEar(x, y, z, q, .28), headAdd(d, x, y, z, rx, q) { return melt(d, melt(melt(limb(rx, y, z, [0, q.HY + .42, -.18], [.02, q.HY + .72, -.32], .15, .14), limb(rx, y, z, [.02, q.HY + .72, -.32], [.10, q.HY + .52, -.66], .15, .13), .08), limb(rx, y, z, [.10, q.HY + .52, -.66], [.14, q.HY + .14, -.74], .13, .04), .08), .06); }, torsoAdd(d, x, y, z) { return melt(d, melt(limb(x, y, z, [0, .48, -.30], [0, .62, -.78], .11, .22), melt(limb(x, y, z, [0, .62, -.78], [0, 1.12, -.92], .22, .23), limb(x, y, z, [0, 1.12, -.92], [0, 1.42, -.72], .22, .10), .08), .08), .08); },
    paint: q => q.muzzle(.40, .23) + `
        c = mix(c, c_c6, smoothstep(${nn(q.HY + .46)}, ${nn(q.HY + .49)}, o.y - o.z * 0.4) * step(o.z, -0.05) * step(ax, 0.3)); c = mix(c, c_accent, (1.0 - smoothstep(0.03, 0.04, abs(o.y - o.z * 0.4 - ${nn(q.HY + .53)}))) * step(o.z, -0.05) * step(ax, 0.26) * step(-0.36, o.z));` + q.cloth('c_c5', 'c_c6', 'c_belly') + `
        float lg = step(o.y, 0.34) * smoothstep(0.125, 0.135, o.y); c = mix(c, mix(c_accent, c_c5, step(0.0, sin(o.y * 74.0))), lg); c = mix(c, c_belly, bd * front * (1.0 - smoothstep(0.0, 0.01, abs(length(vec2(o.x, o.y - 0.66)) - 0.075) - 0.012)));  c = mix(c, diffuse, step(o.z, -0.40) * bd); c = mix(c, c_belly, smoothstep(1.24, 1.40, o.y) * step(o.z, -0.5) * bd);`, gear() {} }),
  barnaby: folk({ L: .32, T: .78, w: [.66, .50], head: [.68, .54, .58], up: .72, ra: .13, lr: .18, foot: 1.2, eye: [.36, .06, .20], wide: 1.35, top: .3, ears: (x, y, z, q) => egg(x, y, z, [.70, q.HY + .10, 0], [.09, .11, .07]), headAdd(d, x, y, z, rx, q) { return melt(d, egg(x, y, z, [.17, q.HY - .24, .50], [.22, .16, .16]), .08); }, face: q => ({ mouthY: q.HY - .47, mouthSize: .30, nose: 0 }),
    paint: q => q.muzzle(.46, .24) + q.cloth('c_c5', 'c_c6', 'c_c6') + `
        c = mix(c, c_belly, bd * front * (1.0 - smoothstep(0.0, 0.012, ax - 0.13 - max(0.0, o.y - 0.5) * 0.10)) * step(0.32, o.y)); c = mix(c, c_accent, bd * (1.0 - hnd) * front * step(0.13, ax) * (1.0 - smoothstep(0.030, 0.040, length(vec2(ax - 0.27, fract(o.y * 4.6) / 4.6 - 0.11)))) * step(0.36, o.y));`,
    gear(g, q) { const m = g.matte('#8A5A3C', .14), y = q.HY - .20, z = g.front(0, y); for (const s of [1, -1]) { const w = g.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, .02, .0], [.16, .02, .05], [.34, -.06, .0], [.52, -.02, -.14], [.58, .12, -.18]].map(p => new THREE.Vector3(p[0] * s, p[1], p[2]))), 22, .062, 10), m, g.onHead); w.position.set(0, y - .03, z + .04); w.scale.set(1, 1.35, 1); g.add(new THREE.ConeGeometry(.045, .20, 12).rotateX(Math.PI), g.matte('#FFFDF2', .2), g.onHead).position.set(.15 * s, y - .20, z - .03); } g.add(new THREE.SphereGeometry(.085, 16, 12).scale(1.15, .85, .8), g.matte('#E8806A', .15), g.onHead).position.set(0, y + .09, z + .05);
      const hats = g.parts.hats = [], mk = () => { const h = new THREE.Group(); h.position.set(0, q.HY + .46, -.04); h.rotation.z = -.12; g.onHead.add(h); h.visible = !hats.length; hats.push(h); return h; }; let h = mk(); const a = g.matte('#9B7BE0', .14), b = g.matte('#FFC94D', .25); for (const [x, r, c] of [[-.24, .8, '#FF6B5B'], [0, 0, '#FFC94D'], [.24, -.8, '#28C2D1']]) { const t = g.add(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(x * .5, 0, 0), new THREE.Vector3(x * 1.2, .5, 0), new THREE.Vector3(x * 3.0, .42 + (x ? 0 : .3), .05)), 12, .13, 12), g.matte(c, .14), h); g.add(new THREE.SphereGeometry(.09, 12, 10), g.matte('#FFFBF0', .3), h).position.set(x * 3.0, .42 + (x ? 0 : .3), .05); } g.add(new THREE.TorusGeometry(.36, .08, 10, 32).rotateX(Math.PI / 2), a, h);
      h = mk(); g.add(new THREE.LatheGeometry([[.30, -.02], [.40, .42], [.45, .42], [.45, .52], [.36, .52], [.34, .44], [0, .42]].map(p => new THREE.Vector2(p[0], p[1])), 30), g.matte('#D9774F', .12), h); for (let i = 0; i < 5; i++) { const p = g.add(new THREE.SphereGeometry(.10, 10, 8).scale(1.3, .5, .8), g.matte('#FF8FB8', .2), h); p.position.set(Math.cos(i * 1.257) * .13, .84, Math.sin(i * 1.257) * .13); } g.add(new THREE.SphereGeometry(.08, 12, 8), b, h).position.y = .87; g.add(new THREE.CylinderGeometry(.025, .03, .42, 8), g.matte('#4DAF5B'), h).position.y = .64;
      h = mk(); { const s = new THREE.Shape(); s.moveTo(-.62, .02); s.quadraticCurveTo(0, -.12, .62, .02); s.lineTo(0, .62); const e = g.add(new THREE.ExtrudeGeometry(s, { depth: .16, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2 }).translate(0, 0, -.08), g.matte('#FFFBF0', .2), h); e.position.y = -.02; g.add(new THREE.SphereGeometry(.05, 10, 8), g.matte('#FF6B5B', .2), h).position.y = .64; } g.parts.nextHat = () => { const i = hats.findIndex(k => k.visible); hats.forEach((k, j) => { k.visible = j === (i + 1) % hats.length; }); }; } }),
  kit: folk({ L: .46, T: .60, w: [.42, .36], head: [.70, .42, .56], up: .84, eye: [.50, .33, .25], ra: .10, lr: .13, foot: 1.35, top: .5, headAdd(d, x, y, z, rx, q) { return melt(d, egg(x, y, z, [.35, q.HY + .32, .12], [.25, .24, .24]), .08); }, face: q => ({ mouthY: q.HY - .16, mouthSize: .62, nose: 0 }),
    paint: q => q.muzzle(.60, .24) + `
        c = mix(c, c_c6, front * (1.0 - smoothstep(0.010, 0.018, length(vec2(ax - 0.045, o.y - ${nn(q.HY + .06)}))))); float sp = min(length((o - vec3(0.12, ${nn(q.HY + .36)}, -0.10)) / 0.11), min(length((o - vec3(-0.18, ${nn(q.HY + .24)}, -0.38)) / 0.14), length((o - vec3(0.42, ${nn(q.HY + .04)}, -0.30)) / 0.13))); c = mix(c, c_c6, 1.0 - smoothstep(0.85, 1.05, sp));` + q.cloth('c_c5', 'c_c5', 'c_belly') + `
        c = mix(c, c_belly, bd * (1.0 - hnd) * front * (1.0 - smoothstep(0.006, 0.014, ax)) * step(${nn(q.L)}, o.y)); c = mix(c, c_belly, step(0.21, o.y) * step(o.y, ${nn(q.L + .1)}) * (1.0 - smoothstep(0.022, 0.030, abs(o.z + 0.02))) * step(0.27, ax) * bd); c = mix(c, c_accent, bd * smoothstep(${nn(q.NC - .07)}, ${nn(q.NC - .06)}, o.y)); float ar = bd * smoothstep(${nn(q.hx - .16)}, ${nn(q.hx - .15)}, ax) * (1.0 - hnd); c = mix(c, c_accent, ar);`,
    gear(g, q) { const m = g.matte('#FFC94D', .35), r = g.add(new THREE.TorusGeometry(.27, .016, 6, 30), g.matte('#FFFBF0', .2), g.onBody, false); r.position.set(0, q.NK - .24, .16); r.rotation.x = -.42; const w = new THREE.Group(); w.position.set(0, q.NK - .50, g.front(0, q.NK - .50) + .06); g.onBody.add(w); g.add(new THREE.CylinderGeometry(.075, .075, .08, 18).rotateX(Math.PI / 2), m, w); g.add(rboxG(.12, .05, .07, .015), m, w).position.set(.08, .045, 0); } }),
  mumble: folk({ L: .36, T: .52, w: [.38, .31], head: [.62, .50, .54], muz: [.22, .14, .17], eye: [.40, .0, .25], back: 1.25, top: .35, ears: (x, y, z, q) => roundEar(x, y, z, q, .80, .74, .19), headAdd(d, x, y, z, rx, q) { return melt(d, limb(x, y, z, [.50, q.HY - .14, 0], [.76, q.HY - .24, -.05], .14, .05), .10); }, torsoAdd(d, x, y, z) { return melt(d, melt(limb(x, y, z, [0, .42, -.32], [.0, .40, -.82], .12, .18), limb(x, y, z, [0, .40, -.82], [0, .62, -1.04], .18, .08), .08), .07); },
    paint: q => q.muzzle(.46, .24) + `
        float mk = length(vec2((ax - 0.27) / 0.30, (o.y - ${nn(q.HY - .01)} + (ax - 0.27) * 0.35) / 0.185)); c = mix(c, c_belly, front * step(${nn(q.HY - .2)}, o.y) * (1.0 - smoothstep(1.24, 1.30, mk))); c = mix(c, c_c6, front * step(${nn(q.NC)}, o.y) * (1.0 - smoothstep(0.94, 1.0, mk)));` + q.cloth('c_accent', 'c_c6', 'c_belly') + `
        c = mix(c, c_belly, bd * (1.0 - hnd) * front * (1.0 - smoothstep(0.0, 0.012, abs(ax - 0.07) - 0.012)) * step(0.62, o.y)); float pk = sup(vec2(ax / 0.18, (o.y - 0.50) / 0.09), 5.0); c = mix(c, c_shade, bd * front * 0.4 * (1.0 - smoothstep(0.92, 1.0, pk))); float tl = step(o.z, -0.40); c = mix(c, diffuse, tl); c = mix(c, c_c6, tl * step(0.0, sin(o.z * 24.0 + o.y * 8.0)));`,
    gear(g, q) { const m = g.matte(g.P.c5, .14), h = new THREE.Group(); h.position.set(0, q.HY + .27, -.03); h.rotation.set(-.1, .35, 0); g.onHead.add(h); g.add(new THREE.SphereGeometry(.52, 30, 14, 0, 6.3, 0, Math.PI / 2).scale(1.02, .62, 1), m, h); const b = g.add(new THREE.SphereGeometry(.34, 22, 10).scale(1, .12, .95), m, h); b.position.set(0, .03, .52); g.add(new THREE.SphereGeometry(.05, 10, 8), g.matte('#FFFBF0', .2), h).position.y = .33; g.add(new THREE.CylinderGeometry(.10, .10, .03, 18).rotateX(Math.PI / 2 - .5), g.matte('#FFFBF0', .2), h, false).position.set(0, .20, .455); } }),
  gloria: folk({ L: .50, T: .92, w: [.42, .33], head: [.50, .45, .48], muz: [.18, .12, .22], skirt: .54, hem: .30, up: 1.18, eye: [.42, .02, .25], ra: .10, lr: .10, foot: .85, top: .85, fwd: .55, headAdd(d, x, y, z, rx, q) { d = melt(d, limb(x, y, z, [0, q.NK - .1, 0], [0, q.HY - .2, 0], .15, .15), .08); const h = melt(melt(egg(rx, y, z, [.02, q.HY + .42, -.10], [.42, .30, .42]), egg(rx, y, z, [.10, q.HY + .72, -.08], [.31, .24, .31]), .08), egg(rx, y, z, [.02, q.HY + .95, -.04], [.18, .15, .18]), .08); return melt(d, h - .012 * Math.sin(y * 26 + rx * 9), .04); }, ears: (x, y, z, q) => roundEar(x, y, z, q, .98, .30, .12), face: q => ({ mouthSize: .46, mouthY: q.HY - .27 }),
    paint: q => q.muzzle(.33, .20) + `
        c = mix(c, c_c5, front * step(${nn(q.HY)}, o.y) * step(o.y, ${nn(q.HY + .23)}) * (1.0 - smoothstep(0.75, 1.05, length(vec2((ax - 0.22) / 0.17, (o.y - ${nn(q.HY + .10)}) / 0.12)))) * 0.75); float hr = smoothstep(${nn(q.HY + .25)}, ${nn(q.HY + .27)}, o.y + 0.10 * o.x * o.x - 0.12 * smoothstep(0.1, -0.2, o.z)); c = mix(c, c_c6, hr);` + q.cloth('c_accent', 'diffuse', 'c_c6') + `
        float ct = bd * (1.0 - hnd) * step(0.28, o.y); c = mix(c, c_shade, ct * front * 0.6 * (1.0 - smoothstep(0.004, 0.012, abs(o.x - 0.05)))); c = mix(c, c_c5, ct * smoothstep(${nn(q.NC - .13)}, ${nn(q.NC - .11)}, o.y)); c = mix(c, c_c5, bd * smoothstep(${nn(q.hx - .15)}, ${nn(q.hx - .14)}, ax) * (1.0 - hnd)); c = mix(c, vec3(1.0, 0.62, 0.08), ct * front * (1.0 - smoothstep(0.030, 0.038, length(vec2(o.x - 0.12, fract(o.y * 4.4) / 4.4 - 0.11)))));`,
    gear(g, q) { const au = g.matte('#FFC23D', .4); for (const s of [1, -1]) g.add(new THREE.SphereGeometry(.055, 12, 10), au, g.onHead).position.set(.50 * s, q.HY - .06, .02); for (let i = 0; i < 11; i++) { const a = (i / 10 - .5) * 2.5; g.add(new THREE.SphereGeometry(.036, 10, 8), g.matte('#FFFBF0', .3), g.onBody, false).position.set(Math.sin(a) * .26, q.NK - .06 - Math.cos(a) * .10, Math.cos(a) * .27); } const c = new THREE.Group(); c.position.set(-(q.hx + .02), q.hy + .10, .24); c.rotation.set(-.3, -.25, .1); g.onHand[1].add(c); g.add(rboxG(.36, .48, .03, .03), g.matte('#8A5A3C'), c); g.add(rboxG(.30, .39, .02, .01), g.matte('#FFFFFF', .2), c, false).position.set(0, -.02, .022); g.add(rboxG(.14, .05, .04, .015), au, c).position.set(0, .22, .02); for (let i = 0; i < 4; i++) g.add(rboxG(.20, .018, .006, .004), g.matte('#A9B4D0'), c, false).position.set(0, .08 - i * .07, .036); } }),
  murk: folk({ L: .40, T: 1.42, w: [.46, .40], head: [.52, .50, .48], skirt: .74, hem: .03, up: .70, eye: [.36, .05, .20], ra: .10, arm: .9, top: .75, wide: 1.4, back: 1.0, cell: .066, headAdd(d, x, y, z, rx, q) { const hood = melt(egg(x, y, z, [0, q.HY + .06, -.14], [.70, .68, .60]), melt(limb(x, y, z, [0, q.HY + .56, -.12], [0, q.HY + .98, -.34], .26, .07), egg(x, y, z, [0, q.HY - .50, -.06], [.62, .24, .54]), .12), .16), hole = egg(x, y, z, [0, q.HY - .02, .50], [.50, .50, .46]); d = melt(-melt(-hood, hole, .05), d, .02); return melt(d, melt(limb(x, y, z, [0, q.HY + .02, .46], [0, q.HY - .16, .66], .085, .115), egg(x, y, z, [0, q.HY - .20, .66], [.13, .12, .12]), .06), .06); }, legs() { return 9; }, face: q => ({ mouthY: q.HY - .36, mouthSize: .34, nose: 0, brow: [.20, q.HY + .24, .16] }),
    paint: q => `
        float win = length(vec2(ax / 0.47, (o.y - ${nn(q.HY - .02)}) / 0.47)); float fc = smoothstep(0.16, 0.22, o.z) * step(${nn(q.NK - .12)}, o.y) * (1.0 - smoothstep(0.97, 1.0, win)); c = mix(c, c_belly, fc); c = mix(c, c_c5, fc * (1.0 - smoothstep(0.10, 0.20, length(o.xy - vec2(0.0, ${nn(q.HY - .20)}))))*step(0.5,o.z)*0.7); c = mix(c, c_accent, (1.0 - fc) * step(${nn(q.NK - .2)}, o.y) * smoothstep(0.1, 0.2, o.z) * (1.0 - smoothstep(1.12, 1.17, win)));
        c = mix(c, c_belly, smoothstep(${nn(q.hx - .06)}, ${nn(q.hx - .05)}, ax) * step(o.y, ${nn(q.NK)}) * step(${nn(q.hy - .2)}, o.y)); float fd = sin(atan(o.x, o.z) * 11.0); c = mix(c, c_shade, 0.35 * smoothstep(0.55, 0.95, fd) * step(o.y, ${nn(q.NK - .2)}) * step(ax, 0.62)); c = mix(c, c_c6, (1.0 - smoothstep(0.10, 0.13, o.y + 0.03 * sin(atan(o.x, o.z) * 13.0))));`,
    gear(g, q) { const b = g.add(new THREE.CylinderGeometry(.10, .10, .05, 20).rotateX(Math.PI / 2), g.matte('#C9B27A', .2), g.onBody); b.position.set(0, q.NK - .34, g.front(0, q.NK - .34) + .02); } }),
  captain: { neck: .74, hip: .5, shoulder: [.30, .62, .05], ear: [.02, .98, 0], leg: [.1, .4, 0], min: [-.7, .1, -.92], max: [.7, 1.36, .7], cell: .042, wide: .9, hand: [.52, .52, .06], belly: [0, .6, .2, .3], k: { arm: .03, leg: .01, ear: .04, neck: .2, earFrom: .8 },
    head(x, y, z) { return egg(x, y, z, [0, .70, .06], [.33, .31, .38]); }, ears(x, y, z) { return egg(x, y, z, [0, 1.02, -.04], [.035, .15, .20]); }, torso(x, y, z) { return melt(egg(x, y, z, [0, .68, -.16], [.22, .22, .30]), melt(egg(x, y, z, [.10, .80, -.60], [.045, .19, .16]), egg(x, y, z, [.10, .56, -.58], [.045, .15, .15]), .05), .08); }, arms(x, y, z) { return egg(x, y, z, [.42, .58, .02], [.13, .035, .10]); }, legs() { return 9; },
    cheek: [.24, .60, .05, .035], face: { eyes: [[.165, .76], [-.165, .76]], eyeSize: .125, mouthY: .575, mouthSize: .18, nose: 0, brow: [.165, .93, .04] },
    paint: `
        c = mix(c, c_belly, 1.0 - smoothstep(0.48, 0.60, o.y)); c = mix(c, c_accent, max(smoothstep(0.90, 1.02, o.y), max(1.0 - smoothstep(-0.52, -0.42, o.z), smoothstep(0.33, 0.38, ax))));`,
    gear(g) { const gl = new THREE.MeshStandardMaterial({ color: '#DFF4FF', transparent: true, opacity: .13, roughness: .03, side: THREE.DoubleSide, depthWrite: false }), wt = new THREE.MeshStandardMaterial({ color: '#7CC9F5', transparent: true, opacity: .13, roughness: .05, depthWrite: false }); const p = [[.0, .02], [.55, .04], [.92, .36], [.98, .74], [.84, 1.12], [.62, 1.36], [.66, 1.44]].map(q => new THREE.Vector2(q[0], q[1])); const b = g.add(new THREE.LatheGeometry(new THREE.SplineCurve(p).getPoints(24), 36), gl, g.onBody, false); b.renderOrder = 6; const w = g.add(new THREE.LatheGeometry(new THREE.SplineCurve(p.slice(0, 5)).getPoints(20).map(v => new THREE.Vector2(v.x * .97, v.y + .01)).concat([new THREE.Vector2(0, 1.12)]), 36), wt, g.onBody, false); w.renderOrder = 5; g.add(new THREE.SphereGeometry(.7, 24, 8, 0, 6.3, 0, 1.5).scale(1, .14, 1).translate(0, .07, 0), g.matte('#F2D9A0', .1), g.onBody, false); g.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [.06, .2, 0], [-.04, .42, .03], [.05, .62, 0]].map(q => new THREE.Vector3(q[0], q[1], q[2]))), 14, .035, 6), g.matte('#4DAF5B', .15), g.onBody, false).position.set(-.52, .12, -.35); } },
  juniper2: Object.assign({}, SHAPES.juniper, { gear(g) { SHAPES.juniper.gear(g); g.tails[g.tails.length - 1].g.visible = false; const cape = new THREE.Group(); cape.position.set(0, 1.18, -.10); g.onBody.add(cape); const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: THREE.DoubleSide }), v = lin('#8C3F6E'), d = lin('#B59A86'); g.add(merge([[blob(40, 18, (a, t) => { const w = lerp(.26, .62, t), b = Math.sin(a), tear = t > .9 ? .10 * Math.abs(Math.sin(a * 7)) : 0; return [b * w, -(.98 - tear) * t, -.12 - .16 * (1 - b * b) * lerp(.5, 1.3, t) + Math.cos(a) * .022]; }), (x, y, z) => v.clone().lerp(d, clamp(smooth(-.55, -1.0, y) + .35 * Math.sin(x * 17) * Math.sin(y * 13), 0, .85))]]), m, cape); g.tails.push({ g: cape, r: 0 }); g.add(new THREE.TorusGeometry(.25, .085, 10, 30).rotateX(Math.PI / 2), g.matte('#FFF3DC', .12), g.onBody).position.set(0, 1.15, 0); const pt = g.add(rboxG(.16, .14, .02, .02), g.matte('#6FA88A', .1), cape); pt.position.set(.22, -.62, -.34); pt.rotation.y = Math.PI - .5; const b = new THREE.Group(); b.position.set(.62, .52, .10); g.onHand[0].add(b); g.add(rboxG(.40, .30, .17, .06), g.matte('#A9714A', .1), b); g.add(new THREE.TorusGeometry(.09, .02, 8, 16, Math.PI), g.matte('#7A4F3A'), b).position.y = .15; g.add(rboxG(.41, .05, .18, .02), g.matte('#7A4F3A'), b); } })
});
/* small things some people always carry. createCharacter('Milo', 'apron') and
   createCharacter('Finn', 'star') add one just for a scene */
const EXTRAS = {
  Ruby(g) { const f = g.matte('#28C2D1', .2); for (const s of [1, -1]) { const r = g.add(new THREE.TorusGeometry(.17, .028, 8, 26), f, g.onHead, false); r.position.set(.20 * s, 1.93, .58); r.rotation.x = -.75; } const b = g.add(rboxG(.42, .38, .18, .08), g.matte('#FFC94D', .12), g.onBody); b.position.set(-.72, .52, .26); b.rotation.y = -.5; for (const [x, y, c] of [[-.10, .08, '#FF6B5B'], [.10, .08, '#3BA7F5'], [-.10, -.09, '#5CBF6A'], [.10, -.09, '#FF8FB8']]) { const p = g.add(rboxG(.15, .12, .05, .03), g.matte(c, .12), b, false); p.position.set(x, y, .10); } },
  Lola(g) { const p = new THREE.Group(); p.position.set(.44, 1.96, .22); p.rotation.set(1.2, 0, .6); g.onHead.add(p); g.add(new THREE.CylinderGeometry(.024, .024, .34, 8), g.matte('#FFC94D', .2), p); g.add(new THREE.ConeGeometry(.025, .07, 8), g.matte('#FFF3D6', .2), p).position.y = .20; },
  Milo(g, k) { if (k !== 'apron') return; const m = g.matte('#FFFBF0', .14); g.add(blob(34, 14, (a, t) => { const w = lerp(.26, .50, t), b = Math.sin(a * 1), e = Math.cos(a); return [b * w, 1.62 - 1.58 * t, lerp(.20, .36, Math.sin(Math.min(1, t * 1.2) * 1.57)) + .09 * (1 - b * b) + e * .018]; }), m, g.onBody); const p = g.add(rboxG(.36, .26, .04, .05), g.matte('#FF6B5B', .12), g.onBody); p.position.set(0, .78, .47); },
  Finn(g, k) { if (k !== 'star') return; const m = g.add(starShape(.13, .065), g.matte('#FFC94D', .4), g.onBody, false); m.position.set(.20, .74, g.front(.20, .74) + .01); m.rotation.y = .3; }
};
function sculpt(S) {
  const K = Object.assign({ arm: .11, leg: .10, ear: .15, neck: .09, earFrom: 1.9 }, S.k);
  const parts = (x, y, z) => { const a = Math.abs(x); return [S.head(a, y, z, x), S.ears(a, y, z), S.torso(a, y, z), S.arms(a, y, z), S.legs(a, y, z)]; };
  const field = (x, y, z) => { const a = Math.abs(x); let d = S.torso(a, y, z); d = melt(d, S.arms(a, y, z), K.arm); d = melt(d, S.legs(a, y, z), K.leg); let h = S.head(a, y, z, x); if (y > K.earFrom) h = melt(h, S.ears(a, y, z), K.ear); return melt(d, h, K.neck); };
  const e = .004, slope = (x, y, z) => { const gx = field(x + e, y, z) - field(x - e, y, z), gy = field(x, y + e, z) - field(x, y - e, z), gz = field(x, y, z + e) - field(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1; return [gx / l, gy / l, gz / l]; };
  /* surface nets: one point per crossed cell, then each point is pulled exactly onto the skin */
  const s = S.cell || .060, n = [0, 1, 2].map(k => Math.ceil((S.max[k] - S.min[k]) / s) + 1), [nx, ny, nz] = n, f = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) f[id(i, j, k)] = field(S.min[0] + i * s, S.min[1] + j * s, S.min[2] + k * s);
  const cell = new Int32Array(f.length).fill(-1), pos = [], nor = [], ao = [], idx = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let mask = 0; for (let c = 0; c < 8; c++) if (f[id(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))] < 0) mask |= 1 << c;
    if (mask === 0 || mask === 255) continue;
    let x = 0, y = 0, z = 0, m = 0;
    for (let c = 0; c < 8; c++) for (const b of [1, 2, 4]) if (!(c & b)) { const o = c | b, A = f[id(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))], B = f[id(i + (o & 1), j + (o >> 1 & 1), k + (o >> 2))]; if (A < 0 !== B < 0) { const t = A / (A - B); x += lerp(c & 1, o & 1, t); y += lerp(c >> 1 & 1, o >> 1 & 1, t); z += lerp(c >> 2, o >> 2, t); m++; } }
    x = S.min[0] + (i + x / m) * s; y = S.min[1] + (j + y / m) * s; z = S.min[2] + (k + z / m) * s;
    let g; for (let r = 0; r < 3; r++) { g = slope(x, y, z); const d = clamp(field(x, y, z), -.03, .03); x -= g[0] * d; y -= g[1] * d; z -= g[2] * d; }
    cell[id(i, j, k)] = pos.length / 3; pos.push(x, y, z); nor.push(...g);
    let a = 0; for (const r of [.08, .18, .34]) a += clamp(field(x + g[0] * r, y + g[1] * r, z + g[2] * r) / r, 0, 1) / 3; ao.push(a);
  }
  const st = [1, nx, nx * ny];
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const p = id(i, j, k); for (let q = 0; q < 3; q++) { const A = f[p] < 0, B = f[p + st[q]] < 0; if (A === B) continue; const u = st[(q + 1) % 3], v = st[(q + 2) % 3], a = cell[p], b = cell[p - u], c = cell[p - u - v], d = cell[p - v]; if (A) idx.push(a, b, c, a, c, d); else idx.push(a, c, b, a, d, c); } }
  /* bones: 0 body, 1 head, 2 3 arms, 4 5 legs, 6 7 ears (right side of the screen first) */
  const si = [], sw = [];
  for (let i = 0; i < pos.length; i += 3) { const [h, r, t, a, l] = parts(pos[i], pos[i + 1], pos[i + 2]), o = pos[i] > 0 ? 0 : 1, w = [[0, t, 13], [1, h, 13], [2 + o, a + .02, 16], [4 + o, l, 16], [6 + o, r + .05, 13]].map(([b, d, k]) => [b, Math.exp(-clamp(d, -.25, 1) * k)]).sort((p, q) => q[1] - p[1]).slice(0, 4), sum = w.reduce((p, q) => p + q[1], 0); w.forEach(q => { si.push(q[0]); sw.push(q[1] / sum); }); }
  const g = new THREE.BufferGeometry(), put = (k, v, c) => g.setAttribute(k, new THREE.Float32BufferAttribute(v, c));
  put('position', pos, 3); put('normal', nor, 3); put('ao', ao, 1); put('skinWeight', sw, 4); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setIndex(idx);
  /* where the skin is at x, y. Past the edge of the head it gives the nearest point, never a miss */
  const front = (x, y) => { let z = S.max[2] + .1, best = 9, at = 0; for (let i = 0; i < 60 && z > -.3; i++) { const d = field(x, y, z); if (d < best) { best = d; at = z; } if (d < .0008) break; z -= Math.max(d * .9, .002); } return at; };
  return { g, front, field, slope };
}

/* ---------- character materials ---------- */
const matCache = {}, rimLevel = { value: 1 };
/* soft toy finish, with every colour area painted on the one skin */
function skinMaterial(P, S, key) {
  const bl = S.belly || [0, S.neck * .64, .26, .42], u = { uRimLevel: rimLevel, uCheekOn: { value: .6 }, uHot: { value: 0 }, uGlowK: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) }, uBloat: { value: 0 }, uPuff: { value: new THREE.Vector2() }, uBel: { value: new THREE.Vector4(...bl) }, uChk: { value: new THREE.Vector4(S.cheek[0], S.cheek[1] - .02, S.max[2] * .45, Math.max(.12, S.cheek[2] * 1.7)) } };
  for (const k of ['belly', 'cheek', 'rim', 'accent', 'earInner', 'shade', 'c5', 'c6']) u['c_' + k] = { value: lin(P[k] || '#ffffff') };
  const m = new THREE.MeshStandardMaterial({ color: lin(P.body), roughness: .72, metalness: 0, skinning: true });
  m.userData.u = u;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao;varying vec3 vO;varying float vAo;uniform float uBloat;uniform vec2 uPuff;uniform vec4 uBel,uChk;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vO = position; vAo = ao; { vec3 b = (position - uBel.xyz) / uBel.w; vec3 pl = (position - vec3(uChk.x, uChk.yz)) / uChk.w, pr = (position - vec3(-uChk.x, uChk.yz)) / uChk.w;
        transformed += normalize(position - vec3(0.0, uBel.y, 0.0) + vec3(0.0, 0.0, 0.001)) * uBloat * uBel.w * 0.55 * exp(-dot(b, b) * 0.55) + normal * uChk.w * 0.62 * (uPuff.x * exp(-dot(pl, pl)) + uPuff.y * exp(-dot(pr, pr))); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vO;varying float vAo;uniform vec3 c_belly,c_cheek,c_rim,c_accent,c_earInner,c_shade,c_c5,c_c6;uniform float uRimLevel,uCheekOn,uHot,uGlowK;uniform vec3 uTint;
        float sup(vec2 p, float n) { return pow(pow(abs(p.x), n) + pow(abs(p.y), n), 1.0 / n); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 o = vO; float ax = abs(o.x), front = smoothstep(0.0, 0.12, o.z); vec3 c = diffuseColor.rgb;
${S.paint}
        float ck = length((vec2(ax, o.y) - vec2(${S.cheek[0].toFixed(3)}, ${S.cheek[1].toFixed(3)})) / vec2(${S.cheek[2].toFixed(3)}, ${S.cheek[3].toFixed(3)}));
        c = mix(c, c_cheek, front * uCheekOn * exp(-ck * ck * 1.5));
        c = mix(c, vec3(1.0, 0.16, 0.10), uHot * 0.55 * front * smoothstep(${(S.cheek[1] - S.cheek[3] * 5).toFixed(2)}, ${(S.cheek[1] + .4).toFixed(2)}, o.y)); c *= uTint;
        diffuseColor.rgb = c * mix(c_shade, vec3(1.0), smoothstep(0.10, 0.95, vAo));`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float fr = 1.0 - saturate(dot(normal, normalize(vViewPosition)));
        totalEmissiveRadiance += diffuseColor.rgb * uGlowK; totalEmissiveRadiance += diffuseColor.rgb * uRimLevel * (0.17 + 0.20 * fr) + c_rim * uRimLevel * 0.26 * pow(fr, 3.0);`);
  };
  m.customProgramCacheKey = () => 'skin-' + key;
  return m;
}
/* a drawing moulded onto the face. The drawing itself is code, so it blends
   between any two expressions and never goes blurry. */
function decal(vars, code, uniforms, key) {
  const m = new THREE.MeshStandardMaterial({ roughness: .45, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  m.userData.u = uniforms;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniforms, { uRimLevel: rimLevel });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 mp;varying vec2 vMp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMp = mp;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vMp;uniform float uRimLevel;' + vars)
      .replace('#include <color_fragment>', '#include <color_fragment>\nvec4 ink = vec4(0.0); float lit = 0.0;\n' + code + '\nif (ink.a < 0.01) discard; diffuseColor = ink;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * (0.17 * uRimLevel + lit);');
  };
  m.customProgramCacheKey = () => key; return m;
}
const EYE = `
  vec2 p = vMp; p.x *= uSide;                      /* + is the outer side */
  float w = 0.84, k = clamp(p.x / w, -1.0, 1.0), arc = sqrt(max(0.0, 1.0 - k * k));
  float shut = mix(-0.34 - 0.20 * (1.0 - k * k), -0.42 + 0.56 * (1.0 - k * k), uE.y);   /* blink, or a happy arch */
  float top = mix(shut, arc * 0.98 + 0.05 * k, uE.x) + uE.w * k - abs(uE.w) * 0.55, bot = mix(shut, -arc * 0.98, uE.x);
  float aa = 0.035, inx = 1.0 - smoothstep(w - aa, w, abs(p.x));
  float ball = inx * smoothstep(bot - aa, bot + aa, p.y) * (1.0 - smoothstep(top - aa, top + aa, p.y)) * smoothstep(0.02, 0.12, uE.x);
  vec2 q = p - vec2(uLook.x * uSide - 0.05, uLook.y); float r = length(q / vec2(0.70, 0.86)) / uE.z;
  vec3 col = mix(vec3(0.90, 0.93, 1.0), vec3(1.0), smoothstep(0.9, 0.2, p.y));
  float g = smoothstep(0.55, -0.75, q.y);
  vec3 ir = mix(uDeep, uIris, smoothstep(0.10, 0.75, g)); ir = mix(ir, uGlow, smoothstep(0.62, 1.0, g) * (1.0 - smoothstep(0.55, 0.95, r)));
  ir = mix(ir, uDeep, smoothstep(0.80, 0.97, r)); ir = mix(ir, uDeep * 0.6, 1.0 - smoothstep(0.36, 0.50, r));
  col = mix(col, ir, 1.0 - smoothstep(0.96, 1.02, r));
  col *= mix(0.70, 1.0, smoothstep(0.02, 0.34, top - p.y));                                /* soft shade under the lash */
  float h1 = length((p - vec2(uGlint * uSide * 0.27 + uLook.x * uSide * 0.5, 0.40 + uLook.y * 0.4)) / vec2(0.235, 0.27));
  float h2 = length((p - vec2(-uGlint * uSide * 0.27 + uLook.x * uSide * 0.5, -0.44 + uLook.y * 0.4)) / vec2(0.12, 0.13));
  float gl = max(1.0 - smoothstep(0.88, 1.06, h1), 1.0 - smoothstep(0.80, 1.10, h2)); col = mix(col, vec3(1.0), gl); lit = max(gl * 0.7, 0.10);
  /* one soft brush stroke for the lash: thin at the nose, full on the outside */
  float lash = 0.0; vec2 a0 = vec2(0.0);
  for (int i = 0; i <= 14; i++) {
    float t = float(i) / 14.0, th = mix(0.16, 3.02, t), xx = -w * cos(th), k1 = xx / w;
    float s1 = mix(-0.34 - 0.20 * (1.0 - k1 * k1), -0.42 + 0.56 * (1.0 - k1 * k1), uE.y);
    vec2 b0 = vec2(xx, mix(s1, sin(th) * 0.98 + 0.05 * k1, uE.x) + uE.w * k1 - abs(uE.w) * 0.55) + vec2(0.05, 0.03) * smoothstep(0.8, 1.0, t);
    if (i > 0) { vec2 ba = b0 - a0, pa = p - a0; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0), at = t - (1.0 - h) / 14.0;
      float wd = mix(0.030, 0.105, smoothstep(0.0, 0.62, at)) * (1.0 - 0.55 * smoothstep(0.80, 1.0, at));
      lash = max(lash, 1.0 - smoothstep(wd - aa, wd + aa, length(pa - ba * h))); }
    a0 = b0;
  }
  ink = vec4(mix(col, uDark, lash), max(ball, lash)); lit *= 1.0 - lash;`;
const MOUTH = `
  /* uM = half width, smile, open, round. uN = smirk, tongue, nose size */
  float w = uM.x, x = clamp(vMp.x, -w, w), k = x / w, arch = sqrt(max(0.0, 1.0 - k * k));
  float base = uM.y * (k * k - 0.45) + uN.x * k * 0.5;
  float up = base + arch * uM.z * mix(0.05, 0.62, uM.w), lo = base - arch * uM.z * mix(0.95, 0.62, uM.w);
  float d = 9.0; vec2 a0 = vec2(0.0), a1 = vec2(0.0);
  for (int i = 0; i <= 12; i++) {
    float th = float(i) / 12.0 * 3.14159, kk = -cos(th), sn = sin(th), bb = uM.y * (kk * kk - 0.45) + uN.x * kk * 0.5;
    vec2 b0 = vec2(kk * w, bb + sn * uM.z * mix(0.05, 0.62, uM.w)), b1 = vec2(kk * w, bb - sn * uM.z * mix(0.95, 0.62, uM.w));
    if (i > 0) { vec2 g0 = b0 - a0, h0 = vMp - a0, g1 = b1 - a1, h1 = vMp - a1; d = min(d, min(length(h0 - g0 * clamp(dot(h0, g0) / dot(g0, g0), 0.0, 1.0)), length(h1 - g1 * clamp(dot(h1, g1) / dot(g1, g1), 0.0, 1.0)))); }
    a0 = b0; a1 = b1;
  }
  if (abs(vMp.x) < w && vMp.y < up && vMp.y > lo) d = -d;
  float t = 0.034, aa = 0.014, inside = (1.0 - smoothstep(-aa, aa, d + t * 0.3)) * smoothstep(0.03, 0.10, uM.z);
  vec3 c = mix(uIn * 0.75, uIn, smoothstep(up, lo, vMp.y));
  float tg = length((vMp - vec2(0.0, lo + 0.01)) / vec2(w * 0.62, 0.24 * uN.y + 0.001));
  c = mix(c, uTongue, (1.0 - smoothstep(0.92, 1.06, tg)) * step(0.05, uN.y));
  ink = vec4(mix(uDark, c, inside), 1.0 - smoothstep(t - aa, t + aa, d));
  /* button nose */
  float n = length((vMp - vec2(0.0, 0.235)) / (vec2(0.092, 0.060) * max(uN.z, 0.01))); float no = step(0.05, uN.z) * (1.0 - smoothstep(0.86, 1.06, n));
  ink = mix(ink, vec4(mix(uDark, vec3(1.0), 0.55 * (1.0 - smoothstep(0.2, 0.42, length((vMp - vec2(-0.028, 0.258)) / vec2(0.09, 0.06))))), 1.0), no);`;

let blobShadowTex;
function shadowTexture() {
  if (blobShadowTex) return blobShadowTex;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.45, 'rgba(255,255,255,.62)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return (blobShadowTex = new THREE.CanvasTexture(c));
}

/* ==========================================================================
   createCharacter(name, skin)
   ========================================================================== */
/* ==========================================================================
   ACTING. Every action below is a little performance in the order an animator
   works: the eyes go first, then a wind up, the action, an overshoot and a
   settle. X holds the pose offsets; anything not set drifts back to rest.
   bend  hips forward   nod  head down     turn  head sideways   tip  head tilt
   aL aR arms out       fL fR arms forward sink  knees bend      rise off the ground
   lay   1 = lying down puff cheeks        bloat tummy           size whole body
   open  mouth          shut eyelids       spin  turn on the spot
   hold  1 = both hands on the thing in the grip   up  1 = grip at the mouth
   ========================================================================== */
const REST = { bend: 0, side: 0, nod: 0, turn: 0, tip: 0, aL: 0, aR: 0, fL: 0, fR: 0, sink: 0, rise: 0, lay: 0, puffL: 0, puffR: 0, bloat: 0, size: 1, open: 0, wide: 0, shut: 0, spin: 0, hold: 0, up: 0, kL: 0, kR: 0, sq: 0, sit: 0, hx: 0, hy: 0, hz: 0, reach: 0 };
/* key(t, 0,0, .2,1, 1,0): smooth value through time, value pairs */
const key = (t, ...k) => { if (t <= k[0]) return k[1]; for (let i = 2; i < k.length; i += 2) if (t < k[i]) return lerp(k[i - 1], k[i + 1], smooth(k[i - 2], k[i], t)); return k[k.length - 1]; };
const wob = (t, f, d) => Math.sin(t * f) * Math.exp(-t * (d || 0));
const ACTS = {
  /* ---- using things ---- */
  pickup: { time: 1.25, run(t, X, o, me) { const low = clamp(1 - o.h, 0, 1), high = clamp(o.h - 1.25, 0, 1), g = key(t, .12, 0, .48, 1, .62, 1, .85, 0); me.gaze(o.at); X.nod = key(t, 0, 0, .15, low * .35 - high * .4, .6, low * .3 - high * .4, 1, 0); X.sink = g * low * 1.15 - high * g * .2 + key(t, 0, 0, .1, -.15, .2, 0); X.bend = g * low * .75; X.rise = high * g * .10;
      X.reach = key(t, .15, 0, .45, 1, .62, 1, .8, 0); if (t > .58 && !o.took) { o.took = 1; me.take(o.item, o.heavy); me.kick(1.6); me.fx('pop'); } if (o.took) { X.hold = 1; X.up = key(t, .58, 0, .85, .42, 1.15, 0); X.sq = key(t, .6, 0, .72, .07, .9, -.04, 1.1, 0); if (o.heavy) { X.sink += .4; X.bend = -.18; X.tip = wob(t, 40, 0) * .03; } } } },
  putdown: { time: .9, run(t, X, o, me) { X.hold = t < .5 ? 1 : 0; X.sink = key(t, 0, 0, .4, 1, .6, 1, .9, 0); X.bend = key(t, 0, 0, .4, .65, .6, .65, .9, 0); X.up = key(t, 0, 0, .4, -.9); X.nod = key(t, 0, 0, .3, .3, .9, 0); if (t > .48 && !o.d) { o.d = 1; me.drop(); } } },
  eat: { time: 4.7, run(t, X, o, me) { const n = Math.min(2, Math.floor(t / 1.2)), u = t - n * 1.2; if (t < 3.6) { X.hold = 1; X.up = key(u, 0, .1, .30, 1.05, .45, 1.05, .62, .15); X.nod = key(u, 0, 0, .22, -.16, .34, .24, .5, 0); X.open = u < .34 ? key(u, .05, 0, .24, .85, .30, .85, .34, 0) : Math.max(0, Math.sin(u * 17)) * .10; X.wide = u < .34 ? .5 : 0; X.shut = u > .3 && u < .42 ? 1 : 0;
        const ch = u > .36 ? key(u, .36, 0, .46, 1, 1.05, .85, 1.18, .2) : (n ? .2 : 0), side = Math.sin(u * 8.5); X.puffL = ch * (.75 + side * .45); X.puffR = ch * (.75 - side * .45); X.tip = u > .4 ? side * .05 : 0; if (u > .33 && o.b !== n) { o.b = n; me.bite(n === 2 ? 0 : [.78, .5][n]); me.kick(-1.2); me.fx('crumb'); me.face('bliss'); } }
      else { const g = t - 3.6; X.hold = 0; X.puffL = X.puffR = key(g, 0, .6, .22, 0); X.nod = key(g, 0, 0, .18, -.25, .36, .14, .6, 0); X.sq = key(g, .12, 0, .26, .08, .42, -.07, .7, 0); X.bloat = key(g, .25, 0, .4, .35, .8, 0); X.aL = X.aR = key(g, .4, 0, .6, .5, 1, 0); if (g > .3 && !o.g) { o.g = 1; me.fx('gulp'); me.face('bliss'); } } } },
  offer: { time: 1.9, run(t, X, o, me) { X.hold = 1; X.up = key(t, 0, 0, .4, .1); X.hz = key(t, .1, 0, .5, .34, 1.4, .34, 1.8, 0); X.bend = key(t, .1, 0, .5, .22, 1.4, .22, 1.8, 0); X.tip = key(t, .3, 0, .6, .16, 1.4, .16, 1.8, 0); me.face('shy'); } },
  toss: { time: .9, run(t, X, o, me) { X.hold = t < .42 ? 1 : 0; X.up = key(t, 0, 0, .22, -.7, .42, .9); X.sink = key(t, 0, 0, .22, .7, .42, -.2, .7, 0); X.nod = key(t, 0, 0, .2, .2, .45, -.25, .8, 0); if (t > .42) { X.aL = X.aR = key(t, .42, 1.1, .85, 0); } if (t > .42 && !o.d) { o.d = 1; me.fling(o.to); } } },
  /* ---- the body ---- */
  hungry: { time: 3.6, run(t, X, o, me) { me.face('hungry'); const r = key(t, .3, 0, .5, 1, 1.2, 1, 1.4, 0, 2.1, 0, 2.25, .8, 2.6, .8, 2.8, 0); X.bloat = -.35 * key(t, 0, 0, .4, 1, 3, 1, 3.5, 0) + r * Math.sin(t * 34) * .13; X.nod = key(t, 0, 0, .5, .42, 1.3, .42, 1.7, -.15, 2.2, .35, 3, .2, 3.6, 0); X.reach = key(t, .3, 0, .7, .95, 2.9, .95, 3.4, 0); X.bend = key(t, .2, 0, .6, .16, 3, .16, 3.5, 0); X.tip = Math.sin(t * 2.6) * .06; me.touch('belly', Math.sin(t * 7) * .09); if (t > .35 && !o.a) { o.a = 1; me.fx('rumble'); } if (t > 1.5 && !o.b) { o.b = 1; me.fx('think'); } } },
  burp: { time: 2.5, run(t, X, o, me) { if (t < 1) { X.puffL = X.puffR = key(t, 0, 0, .8, 1.25); X.shut = key(t, .4, 0, .7, 1); X.bend = key(t, 0, 0, .9, -.26); X.sq = key(t, 0, 0, .9, -.08); X.tip = wob(t, 30, 0) * .02 * t; X.bloat = .35 * t; } else { const u = t - 1; if (!o.a) { o.a = 1; me.fx('burp'); me.kick(3); me.face('surprised'); } X.open = key(u, 0, 1.0, .35, .8, .5, 0); X.nod = key(u, 0, -.35, .5, 0); X.bend = key(u, 0, .22, .4, 0); if (u > .7) { me.face('shy'); X.reach = key(u, .7, 0, .9, 1, 1.3, 1, 1.5, 0); me.touch('mouth', 0); X.tip = key(u, .7, 0, 1, .15, 1.4, 0); } } } },
  pat: { time: 2.4, run(t, X, o, me) { me.face('bloated'); X.bend = key(t, 0, 0, .4, -.16, 2, -.16, 2.4, 0); X.reach = key(t, .1, 0, .5, 1, 2, 1, 2.3, 0); me.touch('belly', Math.sin(t * 9) * .05); X.nod = key(t, 0, 0, .5, .25, 2, .1, 2.4, 0); X.puffL = X.puffR = .35 * key(t, .8, 0, 1.2, 1, 2, 0); } },
  yawn: { time: 2.7, run(t, X, o, me) { me.face('tired'); X.open = key(t, .3, 0, .9, 1.05, 1.7, 1.05, 2.1, 0); X.wide = -.1; X.shut = key(t, .5, 0, .9, 1, 1.9, 1, 2.3, 0); X.nod = key(t, .2, 0, 1, -.42, 1.7, -.42, 2.2, .1, 2.7, 0); X.bend = key(t, .2, 0, 1, -.16, 1.7, -.16, 2.2, 0); X.aL = key(t, .4, 0, 1.1, 1.15, 1.8, 1.15, 2.4, 0); X.aR = key(t, .5, 0, 1.2, 1.0, 1.8, 1.0, 2.4, 0); X.sq = key(t, .4, 0, 1.1, .10, 1.8, .10, 2.2, -.05, 2.6, 0); if (t > .8 && !o.a) { o.a = 1; me.fx('yawn'); } } },
  /* sleep: yawn, rub an eye, nod off twice, turn round like a puppy, flop, breathe */
  sleep: { time: 1e9, run(t, X, o, me) { if (t < 2.5) { ACTS.yawn.run(t, X, o, me); return; } let u = t - 2.5;
      if (u < 1.3) { me.face('tired'); X.reach = key(u, 0, 0, .25, 1, 1, 1, 1.25, 0); me.touch('eye', Math.sin(u * 16) * .035); X.tip = key(u, 0, 0, .3, .16, 1, .16, 1.3, 0); return; } u -= 1.3;
      if (u < 2.6) { me.face('sleepy'); X.nod = key(u, 0, 0, .9, .55, 1.0, -.08, 1.2, 0, 2.1, .6, 2.25, -.05, 2.5, 0); X.shut = key(u, .2, 0, .8, 1, .98, 1, 1.02, 0, 1.4, 0, 2, 1, 2.2, 1, 2.26, 0); X.bend = X.nod * .3; X.sink = X.nod * .3; return; } u -= 2.6;
      if (u < 1.7) { me.face('sleepy'); X.spin = key(u, 0, 0, 1.6, Math.PI * 2); X.sink = .5; X.bend = .3; X.nod = .3; me.shuffle(u < 1.55); return; } u -= 1.7; me.shuffle(false);
      me.face('sleeping'); const d = smooth(0, .75, u); X.spin = Math.PI * 2; X.lay = d; X.shut = 1; X.sq = key(u, 0, .05, .6, .04, .8, -.10, 1.05, .03, 1.3, 0); const b = Math.sin(u * 1.35); if (u > 1.2) { X.bloat = .10 + b * .16; X.sq += b * .012; X.open = Math.max(0, b) * .22; X.tip = .20 + .02 * b; } else X.tip = .20 * d; if (u > .7 && !o.f) { o.f = 1; me.fx('flop'); } if (u > 1.6 && (o.z || 0) < Math.floor((u - .4) / 2.33)) { o.z = Math.floor((u - .4) / 2.33); me.fx('zzz'); } o.deep = u > 1; } },
  wake: { time: 2.4, run(t, X, o, me) { X.lay = key(t, .5, 1, 1.0, 0); X.shut = key(t, 0, 1, .25, .4, .35, 1, .5, .2, .8, 0); X.nod = key(t, 0, 0, .3, -.3, .6, 0); X.sq = key(t, .7, 0, 1, .06, 1.2, 0); if (t > 1) { X.aL = X.aR = key(t, 1, 0, 1.4, 1.15, 1.8, 1.15, 2.2, 0); X.bend = key(t, 1, 0, 1.4, -.2, 1.8, -.2, 2.2, 0); X.sq += key(t, 1, 0, 1.4, .1, 1.8, .1, 2.1, -.05, 2.4, 0); X.tip = t > 1.9 ? Math.sin(t * 40) * .10 : 0; me.face('happy'); } } },
  shiver: { time: 2.4, run(t, X, o, me) { me.face('scared'); X.reach = key(t, 0, 0, .3, 1, 2, 1, 2.3, 0); me.touch('hug', 0); X.sink = .35 * key(t, 0, 0, .3, 1, 2, 1, 2.4, 0); X.tip = Math.sin(t * 46) * .022; X.puffL = X.puffR = .3; if (Math.floor(t * 1.6) !== o.n) { o.n = Math.floor(t * 1.6); me.fx('breath'); } } },
  slip: { time: 2.8, run(t, X, o, me) { if (t < .9) { me.face('scared'); const s = Math.sin(t * 24); X.side = s * .16; X.aL = 1.0 + s * .5; X.aR = 1.0 - s * .5; X.kL = s * .7; X.kR = -s * .7; X.bend = -.10 + s * .1; } else { const u = t - .9; X.sit = key(u, 0, 0, .22, 1, 1.4, 1, 1.75, 0); X.bend = key(u, 0, -.5, .25, -.05); X.rise = key(u, 0, .35, .18, 0); if (u > .18 && !o.a) { o.a = 1; me.kick(-3.4); me.face('hurt'); me.fx('bump'); } if (u > .9) { me.face('shy'); X.reach = key(u, .9, 0, 1.1, .8, 1.4, .8, 1.6, 0); me.touch('head', Math.sin(u * 12) * .04); } } } },
  /* ---- mushrooms ---- */
  hiccup: { time: 5.2, run(t, X, o, me) { const n = Math.floor(t / .85), u = t - n * .85; me.face(u < .3 ? 'surprised' : 'shy'); X.sq = key(u, 0, 0, .06, .16, .22, -.05, .4, 0); X.rise = key(u, 0, 0, .07, .16, .2, 0); X.aL = X.aR = key(u, 0, 0, .07, .7, .35, 0); X.open = key(u, 0, 0, .04, .6, .2, 0); if (o.n !== n) { o.n = n; me.fx('hic'); me.tint(n < 5 ? n + 1 : 0); } }, end(o, me) { me.tint(0); } },
  tiny: { time: 7.5, run(t, X, o, me) { X.size = t < .9 ? key(t, 0, 1, .15, 1.12, .3, .75, .45, .9, .6, .5, .75, .6, .9, .34) : t < 6.4 ? .34 : key(t, 6.4, .34, 6.6, .8, 6.75, .6, 7, 1.12, 7.4, 1); me.face(t < 1.4 ? 'surprised' : t < 6.5 ? 'curious' : 'excited'); if (t > 1.2 && t < 2.6) { X.nod = -.45; X.turn = Math.sin(t * 3.4) * .6; } if ((o.k || 0) < (t > .05 ? 1 : 0) + (t > 6.4 ? 1 : 0)) { o.k = (o.k || 0) + 1; me.fx('poof'); } } },
  giant: { time: 7.5, run(t, X, o, me) { X.size = t < 1.1 ? key(t, 0, 1, .2, .9, .4, 1.4, .55, 1.25, .8, 1.8, .95, 1.65, 1.1, 2.0) : t < 6.4 ? 2 : key(t, 6.4, 2, 7.1, 1); me.face(t < 1.6 ? 'surprised' : 'proud'); if (t > 1.8 && t < 3.6) { const s = Math.sin(t * 13); X.reach = 1; me.touch('chest', s * .10); X.bend = -.2; X.open = .5; } if (!o.a) { o.a = 1; me.fx('poof'); } if (t > 6.5 && t < 7) { X.puffL = X.puffR = 1; if (!o.b) { o.b = 1; me.fx('burp'); } } } },
  balloon: { time: 7, run(t, X, o, me) { const g = key(t, 0, 0, 1.2, 1, 5, 1, 5.2, .9, 6.1, 0); X.bloat = g * 1.9; X.puffL = X.puffR = g * 1.3; X.rise = key(t, .7, 0, 2.2, 1.7, 5, 1.9, 6.2, 0) + Math.sin(t * 1.8) * .12 * g; me.face(t < 5 ? 'scared' : 'surprised'); X.aL = g * (.9 + Math.sin(t * 9) * .3); X.aR = g * (.9 - Math.sin(t * 9) * .3); X.kL = Math.sin(t * 7) * .6 * g; X.kR = -X.kL; X.side = Math.sin(t * 1.3) * .22 * g; if (t > 5.1 && t < 6.2) { X.spin = (t - 5.1) * 22; X.open = .5; if (!o.a) { o.a = 1; me.fx('whoosh'); } } }, end(o, me) { me.kick(-2.6); me.fx('bump'); } },
  dance: { time: 6, run(t, X, o, me) { const b = t * 7.8, s = Math.sin(b / 2), k = Math.abs(Math.sin(b / 2)); me.face(o.forced && t < 2.4 ? 'surprised' : 'excited'); X.side = s * .20; X.tip = -s * .22; X.sink = .30 - k * .30; X.aL = .6 + s * .7; X.aR = .6 - s * .7; X.kL = Math.max(0, s) * -.8; X.kR = Math.max(0, -s) * -.8; X.rise = k * .05; const p = Math.floor(t / 1.6) % 4; if (p === 1) { X.fL = X.fR = -1.1; X.aL = X.aR = .1 + s * .3; } if (p === 3) { X.spin = (t % 1.6) / 1.6 * Math.PI * 2; } if (Math.floor(t * 2) !== o.n) { o.n = Math.floor(t * 2); me.fx('note'); } } },
  /* ---- small talk without words ---- */
  wave: { time: 1.9, run(t, X, o, me) { me.face('happy'); X.aR = key(t, 0, 0, .1, -.1, .35, 1.25, 1.5, 1.25, 1.8, 0) + (t > .35 && t < 1.5 ? Math.sin(t * 15) * .28 : 0); X.tip = -.10; X.sq = wob(t, 12, 3) * .04; X.rise = .02; } },
  cheer: { time: 1.8, run(t, X, o, me) { me.face('excited'); const h = Math.abs(Math.sin(t * 5.2)); X.rise = h * .32; X.aL = X.aR = 1.0; X.sq = h * .08 - .04; } },
  shrug: { time: 1.6, run(t, X, o, me) { const g = key(t, 0, 0, .25, 1, 1.1, 1, 1.5, 0); me.face('curious'); X.aL = X.aR = g * .55; X.fL = X.fR = -g * .6; X.tip = g * .24; X.sink = -g * .12; } },
  sniff: { time: 2.8, run(t, X, o, me) { me.face(t < 1.5 ? 'curious' : 'bliss'); const s = t < 1.4 ? Math.max(0, Math.sin(t * 15)) * .06 : 0; X.nod = key(t, 0, 0, .4, -.28, 2.3, -.34, 2.8, 0) - s; X.bend = key(t, 0, 0, .6, .18, 2.3, .18, 2.8, 0); X.sq = s * .5; X.rise = key(t, 1.4, 0, 1.8, .10, 2.4, .10, 2.7, 0); X.turn = Math.sin(t * 2.2) * .25; if (t > 1.4 && !o.a) { o.a = 1; me.fx('heart'); } } },
  tiptoe: { time: 2.2, run(t, X, o, me) { const g = key(t, 0, 0, .4, 1, 1.7, 1, 2.1, 0); X.sq = g * .13; X.rise = g * .07 + (t > .9 && t < 1.6 ? Math.abs(Math.sin(t * 9)) * .12 : 0); X.aR = g * 1.3; X.aL = g * .2; X.nod = -g * .4; me.face('curious'); X.puffL = g * .4; } },
  coverEars: { time: 2.4, run(t, X, o, me) { me.face('hurt'); X.reach = key(t, 0, 0, .25, 1, 2, 1, 2.3, 0); me.touch('ears', 0); X.sink = .5 * key(t, 0, 0, .3, 1, 2, 1, 2.4, 0); X.tip = Math.sin(t * 20) * .03; } },
  comfort: { time: 3.6, run(t, X, o, me) { me.face('shy'); X.sink = key(t, 0, 0, .6, 1.2, 3, 1.2, 3.5, 0); X.bend = key(t, 0, 0, .6, .2, 3, .2, 3.5, 0); X.tip = key(t, .4, 0, .8, .2, 3, .2, 3.4, 0); X.fR = key(t, .5, 0, .8, -1.35, 3, -1.35, 3.4, 0) + (t > .8 && t < 3 ? Math.sin(t * 8) * .16 : 0); X.aR = key(t, .5, 0, .8, .2, 3, 0); X.nod = t > 1 && t < 3 ? Math.sin(t * 5) * .07 : 0; if (t > 1.2 && !o.a) { o.a = 1; me.fx('heart'); } } },
  /* ---- side characters losing it ---- */
  tantrum: { time: 1e9, run(t, X, o, me) { const c = o.calm; if (c) { const u = t - (o.c0 = o.c0 || t); X.lay = key(u, 0, o.down ? 1 : 0, .8, 0); me.face(u < 2.6 ? 'sad' : 'happy'); X.nod = key(u, 1, 0, 1.4, .3, 2.4, .2, 3, 0); X.sq = u > .9 && u < 2.6 ? Math.max(0, Math.sin(u * 7)) * .06 : 0; X.reach = key(u, 1.0, 0, 1.3, 1, 2.2, 1, 2.6, 0); me.touch('eye', Math.sin(u * 14) * .03); if (u > 3) o.done = 1; return; }
      const L = t % 15; o.down = L > 6 && L < 13.4; if (L < 1.8) { me.face('sad'); X.fR = -1.5; X.aR = .2; X.bend = .18; X.side = Math.sin(t * 7) * .08; if (o.p !== 1) { o.p = 1; me.fx('want'); } } else if (L < 3) { o.p = 2; me.face('sad'); X.nod = .3; X.puffL = X.puffR = key(L, 1.8, 0, 2.8, 1); X.sq = -key(L, 1.8, 0, 2.9, .09); X.tip = Math.sin(t * 40) * .012 * (L - 1.8); }
      else if (L < 6) { me.face('crying'); const s = Math.sin(t * 15); X.kL = Math.max(0, s) * -1.0; X.kR = Math.max(0, -s) * -1.0; X.aL = .9 + s * .4; X.aR = .9 - s * .4; X.fL = s * .5; X.fR = -s * .5; X.nod = -.25; X.sq = Math.abs(s) * .05; me.tears(1); if (Math.floor(t * 4.8) !== o.n) { o.n = Math.floor(t * 4.8); me.fx('stamp'); } }
      else if (L < 10) { me.face('crying'); X.lay = smooth(6, 6.5, L); const s = Math.sin(t * 17); X.kL = s * .75; X.kR = -s * .75; X.fL = -.5 + s * .55; X.fR = -.5 - s * .55; X.tip = Math.sin(t * 5) * .22; X.nod = -.12; me.tears(1.4); if (Math.floor(t * 5.4) !== o.n) { o.n = Math.floor(t * 5.4); me.fx('stamp'); } }
      else if (L < 12) { me.face('curious'); X.lay = 1; X.shut = Math.sin((L - 10) * 1.6) * .1; X.turn = key(L, 10, 0, 10.5, .7, 11.2, .7, 11.5, -.5, 12, -.5); X.kL = X.kR = 0; } // is anybody looking?
      else if (L < 13.4) { me.face('crying'); X.lay = 1; const s = Math.sin(t * 19); X.kL = s * .8; X.kR = -s * .8; me.tears(1.6); } else { me.face('sad'); X.lay = key(L, 13.4, 1, 14.1, 0); X.sq = Math.max(0, Math.sin(L * 9)) * .06; } } },
  rage: { time: 9.5, run(t, X, o, me) { const p = me.parts.phones; me.face(t < 7 ? 'angry' : t < 8.4 ? 'surprised' : 'shy'); if (t < 1.8) { const s = Math.abs(Math.sin(t * 9)); X.kR = -s * .45; X.reach = key(t, 0, 0, .3, .9, 1.5, .9, 1.8, 0); me.touch('hug', 0); X.puffL = X.puffR = key(t, .4, 0, 1.6, 1.3); X.tip = -.08; me.hot(t / 1.8); }
      else if (t < 3) { const u = t - 1.8; X.reach = key(u, 0, 0, .25, 1, .8, 1, 1.0, 0); me.touch('ears', 0); X.sink = key(u, 0, 0, .4, .5, .9, 0); X.rise = u > .5 ? .05 : 0; if (p) { const k = smooth(.3, .8, u); p.position.y = k * .75; p.position.z = k * .15; } X.aL = X.aR = key(u, .5, 0, .9, 1.2); if (u > .85) X.reach = 0; me.hot(1); }
      else if (t < 4.2) { const u = t - 3; X.aL = X.aR = key(u, 0, 1.2, .25, 1.35, .42, -.2, .9, 0); X.fL = X.fR = key(u, 0, 0, .25, .5, .42, -1.7, .7, -1, 1.1, 0); X.bend = key(u, 0, 0, .25, -.35, .45, .5, .9, .1, 1.2, 0); X.open = key(u, .25, 0, .4, 1, .9, .7, 1.2, 0); if (u > .38 && !o.a) { o.a = 1; me.kick(2); me.fx('throwPhones'); } me.hot(1); }
      else if (t < 7) { const s = Math.sin(t * 16); X.kL = Math.max(0, s) * -.9; X.kR = Math.max(0, -s) * -.9; X.aL = .5 + s * .3; X.aR = .5 - s * .3; X.open = .4 + s * .1; me.hot(1 - smooth(6, 7, t)); if (Math.floor(t * 5) !== o.n) { o.n = Math.floor(t * 5); me.fx(o.n % 3 ? 'stamp' : 'steam'); } } else { X.nod = key(t, 7, 0, 7.4, .3, 8.2, .3, 8.6, 0); X.tip = key(t, 8.2, 0, 8.6, .2, 9.4, 0); if (t > 8.3 && !o.b) { o.b = 1; me.fx('phonesBack'); } } }, end(o, me) { me.hot(0); } },
  flop: { time: 6, run(t, X, o, me) { if (t < 1) { me.face('surprised'); X.sq = key(t, 0, 0, .15, .16, .6, .1, .9, .05); X.aL = X.aR = 1; X.open = .5; } else if (t < 4.4) { me.face('surprised'); X.lay = smooth(1, 1.35, t); const b = Math.max(0, Math.sin((t - 1.3) * 9)); X.rise = b * .30; X.side = Math.sin(t * 9) * .35; X.kL = X.kR = Math.sin(t * 18) * .5; X.aL = X.aR = Math.abs(Math.sin(t * 18)) * .8; if (Math.floor((t - 1.3) * 1.43) !== o.n) { o.n = Math.floor((t - 1.3) * 1.43); me.fx('stamp'); } } else { X.lay = key(t, 4.4, 1, 5, 0); me.face('shy'); } } },
  knock: { time: 4.2, run(t, X, o, me) { me.face('sassy'); X.turn = key(t, 0, 0, .5, -.75, 1.2, -.75, 1.5, .1, 2.4, .1, 2.7, -.7, 3.6, 0); X.reach = 0; X.aR = 0; X.fL = key(t, 1.4, 0, 1.8, -.3, 2.1, -.1, 2.4, -.35, 2.8, .4, 3.4, 0); X.aL = key(t, 1.4, 0, 1.8, .55, 2.4, .7, 2.65, 1.1, 3.2, 0); X.shut = key(t, 3, 0, 3.3, 1, 3.7, 1, 4, 0); if (t > 2.55 && !o.a) { o.a = 1; me.fx('knock'); } } },
  panic: { time: 5, run(t, X, o, me) { me.face('scared'); const s = Math.sin(t * 13); if (t < 1.6) { X.turn = Math.sin(t * 8) * .7; X.sq = .04; X.reach = .9; me.touch('mouth', 0); } else if (t < 3.8) { X.aL = 1.0 + s * .4; X.aR = 1.0 - s * .4; X.kL = Math.max(0, s) * -.7; X.kR = Math.max(0, -s) * -.7; X.spin = (t - 1.6) * 5.7; X.open = .4; } else { X.spin = 12.57; me.face('tired'); X.sink = .6; X.bend = .3; X.reach = 1; me.touch('chest', Math.sin(t * 5) * .03); } } },
  oops: { time: 4.6, run(t, X, o, me) { if (t < 1.6) { me.face('smug'); X.aL = X.aR = .4; X.bend = -.18; X.nod = -.1; X.tip = Math.sin(t * 5) * .07; } else if (t < 2.8) { if (!o.a) { o.a = 1; me.fx('topple'); } me.face('surprised'); X.aL = X.aR = 1; X.sink = .5; X.reach = t > 2.1 ? 1 : 0; me.touch('ears', 0); } else { me.face('happy'); X.reach = 0; X.aL = X.aR = -.1; X.fL = X.fR = .75; X.nod = -.3; X.turn = Math.sin(t * 3) * .5; X.open = .22; X.wide = -.5; if (Math.floor(t * 2.4) !== o.n) { o.n = Math.floor(t * 2.4); me.fx('note'); } } } },
  knead: { time: 6.5, run(t, X, o, me) { me.face(t < 4 ? 'happy' : t < 5.2 ? 'surprised' : 'shy'); if (t < 4) { const s = Math.sin(t * 6.5); X.bend = .22 + s * .10; X.fL = -1.15 - s * .25; X.fR = -1.15 + s * .2; X.aL = X.aR = -.15; X.nod = .22 + s * .05; X.sq = s * .02; } else if (t < 5.2) { const u = t - 4; X.nod = key(u, 0, -.1, .7, -.4, .82, .5, 1.1, .1); X.shut = u > .3 ? 1 : 0; X.open = key(u, .2, 0, .7, .6, .8, .9, .95, 0); X.sq = key(u, .3, 0, .7, .08, .82, -.12, 1.1, 0); if (u > .8 && !o.a) { o.a = 1; me.fx('flour'); } } else { X.reach = key(t, 5.2, 0, 5.5, .9, 6, .9, 6.4, 0); me.touch('head', Math.sin(t * 13) * .03); } } },
  mop: { time: 1e9, run(t, X, o, me) { me.face(t % 9 > 7 ? 'bliss' : 'happy'); const s = Math.sin(t * 2.6); X.side = s * .10; X.bend = .20; X.fL = -.95 + s * .15; X.fR = -.95 - s * .15; X.aL = -.1 + s * .25; X.aR = -.1 - s * .25; X.tip = -s * .08; X.turn = s * .2; X.nod = .1; } },
  breathe: { time: 6, run(t, X, o, me) { me.face('calm'); const b = .5 - .5 * Math.cos(t * Math.PI * 2 / 3); X.sq = b * .05; X.aL = X.aR = b * .85; X.shut = 1; X.nod = -b * .12; X.rise = b * .02; } },
  /* ---- signature moves, one each ---- */
  storm: { time: 5.6, run(t, X, o, me) { if (t < 1.8) { me.face('sad'); X.puffL = X.puffR = key(t, 0, 0, 1.6, 1); X.sq = key(t, 0, 0, 1.7, .10); X.nod = key(t, .6, 0, 1.6, -.35); X.shut = key(t, 1, 0, 1.5, 1); X.tip = Math.sin(t * 38) * .02 * t; X.bloat = key(t, 0, 0, 1.7, .4); } else if (t < 2.4) { X.nod = .5; X.sq = key(t, 1.8, .1, 1.9, -.16, 2.3, .03); X.open = .8; X.shut = t < 2 ? 1 : 0; if (!o.a) { o.a = 1; me.fx('bolt'); me.kick(-1); } me.glow(t < 2.05 ? .8 : 0); } else if (t < 3.6) { me.face('surprised'); X.rise = key(t, 2.4, 0, 2.55, .35, 2.75, 0); X.turn = Math.sin(t * 9) * .4; } else { me.face('shy'); X.nod = .15; X.tip = .15; if (Math.floor(t * 9) !== o.n) { o.n = Math.floor(t * 9); me.fx('drip'); } } }, end(o, me) { me.glow(0); } },
  boil: { time: 6.2, run(t, X, o, me) { const p = me.parts.lid; if (t < 2.6) { me.face('angry'); const k = t / 2.6; me.hot(k * .9); X.puffL = X.puffR = k; X.tip = Math.sin(t * 50) * .03 * k; X.sq = Math.abs(Math.sin(t * (8 + k * 16))) * .05 * k; if (p) { p.position.y = p.userData.y + Math.abs(Math.sin(t * 30)) * .07 * k; p.rotation.z = Math.sin(t * 34) * .10 * k; } if (Math.random() < k * .25) me.fx('steam'); } else if (t < 4.6) { me.face('crying'); X.nod = -.25; X.sq = .10; X.rise = .06 + Math.abs(Math.sin(t * 22)) * .03; X.aL = X.aR = .8; me.hot(1 - smooth(3.6, 4.6, t)); if (!o.a) { o.a = 1; me.fx('whistle'); } if (Math.floor(t * 14) !== o.n) { o.n = Math.floor(t * 14); me.fx('jet'); } if (p) { p.position.y = p.userData.y + .30 + Math.sin(t * 20) * .07; p.rotation.z = Math.sin(t * 11) * .3; } } else { me.face('bliss'); X.sq = key(t, 4.6, 0, 4.8, -.09, 5.2, .02, 5.6, 0); if (p) { p.position.y = lerp(p.position.y, p.userData.y, .3); p.rotation.z *= .7; } if (!o.b) { o.b = 1; me.kick(-2); me.fx('steam'); } } }, end(o, me) { me.hot(0); const p = me.parts.lid; if (p) { p.position.y = p.userData.y; p.rotation.z = 0; } } },
  glow: { time: 6, run(t, X, o, me) { const b = Math.pow(Math.max(0, Math.sin(t * 2.6)), 2); me.face(t < 1.4 ? 'scared' : 'bliss'); X.sq = b * .14 - .04; X.rise = .05 + b * .16; me.glow(t < 1.4 ? Math.random() * .25 : .08 + b * .26); X.aL = X.aR = .3 + b * .7; X.spin = t > 1.4 ? smooth(1.4, 6, t) * Math.PI * 2 : 0; if (t > 1.4 && Math.floor(t * 3) !== o.n) { o.n = Math.floor(t * 3); me.fx('spark'); } }, end(o, me) { me.glow(0); } },
  crumble: { time: 6.5, run(t, X, o, me) { if (t < 1.6) { me.face('surprised'); X.tip = Math.sin(t * 44) * .03; X.side = Math.sin(t * 36) * .03; X.shut = key(t, 0, 0, 1.2, 1); X.nod = key(t, .5, 0, 1.4, -.3); X.puffL = X.puffR = .6; } else if (t < 4.2) { me.face('sleeping'); X.sq = key(t, 1.6, .1, 1.8, -.30); X.sink = 1.2; X.aL = X.aR = -.5; X.nod = .35; X.tip = .2; if (!o.a) { o.a = 1; me.fx('rocks'); me.kick(-2); } } else { me.face(t < 5.4 ? 'curious' : 'proud'); X.sq = key(t, 4.2, -.30, 4.9, .10, 5.2, 0); X.tip = key(t, 4.2, .2, 4.9, -.1, 5.4, 0); if (!o.b) { o.b = 1; me.fx('rocks'); } X.aL = X.aR = key(t, 4.6, -.4, 5.2, .7, 6.2, 0); } } },
  roar: { time: 6.6, run(t, X, o, me) { const W = me.parts.wings, fl = v => { if (W) W.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * v; }); }; if (t < .9) { me.face('proud'); X.bend = -.2; X.nod = -.3; X.sq = .06; X.puffL = X.puffR = key(t, .2, 0, .8, .9); } else if (t < 1.9) { X.bend = .2; X.open = key(t, .9, 0, 1, 1, 1.5, .8, 1.8, 0); if (!o.a) { o.a = 1; me.fx('smoke'); } } else if (t < 2.8) { me.face('shy'); X.nod = .25; X.turn = Math.sin(t * 5) * .3; } else if (t < 4.1) { me.face('angry'); X.bend = key(t, 2.8, 0, 4, -.35); X.nod = key(t, 2.8, .2, 4, -.45); X.puffL = X.puffR = key(t, 2.8, 0, 4, 1.5); X.sq = key(t, 2.8, 0, 4, .12); X.bloat = key(t, 2.8, 0, 4, .7); fl(key(t, 2.8, 0, 4, .7)); X.aL = X.aR = -.2; } else if (t < 5.2) { X.bend = .25; X.nod = .05; X.turn = .75; X.open = 1; X.aL = X.aR = .8; X.rise = .05; fl(-.3 + Math.sin(t * 30) * .2); if (Math.floor(t * 22) !== o.n) { o.n = Math.floor(t * 22); me.fx('fire'); } if (!o.b) { o.b = 1; me.fx('roar'); } } else { me.face(t < 5.8 ? 'surprised' : 'excited'); fl(Math.sin(t * 22) * .5); } }, end(o, me) { if (me.parts.wings) me.parts.wings.forEach(w => { w.rotation.z = 0; }); } },
  blush: { time: 6, run(t, X, o, me) { const n = Math.min(5, Math.floor(t / .9)); if (o.n !== n) { o.n = n; me.tint(n < 5 ? n + 1 : 0); me.kick(1.4); me.face(['surprised', 'happy', 'curious', 'angry', 'shy', 'shy'][n]); if (n < 5) me.fx('poof2'); } const u = t % .9; X.sq = key(u, 0, .08, .3, -.03, .6, 0); X.side = Math.sin(t * 5) * .06; X.aL = X.aR = [1, .6, .2, .5, -.2, 0][n]; if (n >= 4) { X.reach = .9; me.touch('mouth', 0); X.nod = .15; } if (t > 5.2 && !o.b) { o.b = 1; me.fx('ink'); } }, end(o, me) { me.tint(0); } },
  wobble: { time: 5, run(t, X, o, me) { const d = Math.exp(-t * .55), c = me.parts.cherry; me.face(t < 2.6 ? 'surprised' : 'excited'); X.side = Math.sin(t * 13) * .20 * d; X.sq = Math.sin(t * 17) * .13 * d; X.tip = -Math.sin(t * 13 - .7) * .22 * d; X.bloat = Math.sin(t * 15) * .35 * d; X.aL = X.aR = .7 * d; if (c) { const h = Math.max(0, Math.sin(clamp((t - .3) / 1.7, 0, 1) * Math.PI)); c.position.y = .27 + h * 1.5; c.rotation.z = t > .3 && t < 2 ? t * 9 : 0; } if (t > 2 && !o.a) { o.a = 1; me.kick(-2.6); me.fx('pop'); } }, end(o, me) { const c = me.parts.cherry; if (c) { c.position.y = .27; c.rotation.z = 0; } } },
  cloak: { time: 6, run(t, X, o, me) { const w = key(t, .3, 0, .9, 1, 2.6, 1, 2.75, 0, 3.3, 0, 3.7, 1, 4.7, .6, 5.4, 0); X.fL = X.fR = -w * 1.05; X.aL = X.aR = -w * .35 + (1 - w) * .3; X.sink = w * .5; X.nod = w * .22; me.face(t < 2.6 ? 'scared' : t < 3.4 ? 'excited' : 'sleepy'); if (t > 2.7 && !o.a) { o.a = 1; me.kick(2.4); me.fx('spark'); } if (t > 4) X.nod = .3; } },
  fan: { time: 6, run(t, X, o, me) { me.fan(key(t, 0, .55, .5, 0, 1.2, 1, 4.6, 1, 5.6, .55), t > 1.4 && t < 4.4 ? Math.sin(t * 26) * .02 : 0); me.face(t < .6 ? 'sassy' : 'proud'); X.nod = key(t, .4, 0, 1, -.18, 3, -.18, 3.4, .5, 4.1, .5, 4.6, 0); X.bend = key(t, 3, 0, 3.4, .35, 4.1, .35, 4.6, 0); X.spin = key(t, 1.6, 0, 2.9, Math.PI * 2); X.aL = X.aR = key(t, .5, 0, 1.2, .5, 4.4, .5, 5, 0); if (t > 1.2 && !o.a) { o.a = 1; me.fx('spark'); } }, end(o, me) { me.fan(.55, 0); } },
  tuck: { time: 4.6, run(t, X, o, me) { const w = key(t, .1, 0, .3, 1, 2.6, 1, 2.9, .35, 3.6, .35, 3.9, 0); me.face(t < 2.6 ? 'scared' : 'curious'); X.sink = w * 1.3; X.sq = -w * .16; X.nod = w * .25; X.aL = X.aR = -w * .4; X.shut = t < 2.5 ? w : 0; X.turn = t > 2.8 && t < 3.6 ? Math.sin(t * 6) * .5 : 0; if (t < .3 && !o.a) { o.a = 1; me.fx('hic'); } } },
  hop: { time: 1.6, run(t, X, o, me) { me.face('excited'); for (const a of [.12, .82]) { const u = clamp((t - a) / .55, 0, 1); X.rise += Math.sin(u * Math.PI) * .55; X.sq += u > 0 && u < 1 ? .07 : 0; } X.aL = X.aR = X.rise * 1.2; if (t > .68 && !o.a) { o.a = 1; me.kick(-1.6); me.fx('stamp'); } if (t > 1.38 && !o.b) { o.b = 1; me.kick(-1.6); me.fx('stamp'); } } },
  horn: { time: 3.4, run(t, X, o, me) { const w = key(t, .1, 0, .9, 1, 2.6, 1, 2.9, 0); me.face(t < 2.8 ? 'surprised' : 'proud'); X.puffL = X.puffR = w * 1.7; X.shut = w > .8 ? 1 : 0; X.fL = X.fR = 0; X.aL = -.1; X.aR = w * .38; X.nod = -.25 * w; X.sq = w * .05 * Math.sin(t * 26); X.bend = -.12 * w; if (t > .95 && !o.a) { o.a = 1; me.fx('honk'); } if (t > 1 && t < 2.6 && Math.floor(t * 5) !== o.n) { o.n = Math.floor(t * 5); me.fx('note'); } } },
  eatair: { time: 3.2, run(t, X, o, me) { me.face('bliss'); X.nod = key(t, 0, 0, .4, .55, 1.2, .55, 1.7, 0); X.bend = key(t, 0, 0, .4, .25, 1.2, .25, 1.7, 0); const c = Math.sin(t * 13); X.puffL = Math.max(0, c) * .7; X.puffR = Math.max(0, -c) * .7; X.open = t < 1.2 ? .35 + .3 * c : 0; if (Math.floor(t * 4) !== o.n) { o.n = Math.floor(t * 4); me.fx('crumb'); } } },
  flap: { time: 1e9, run() {} }
};

const everyone = [], sculpted = {};
function createCharacter(name, skin) {
  const C = CHARACTERS[name] || CHARACTERS.Buddy, P = PALETTES[C.palette], S = SHAPES[C.shape];
  const body = sculpted[C.shape] || (sculpted[C.shape] = sculpt(S)), { front } = body;
  const matte = (hex, k) => new THREE.MeshStandardMaterial({ color: lin(hex), roughness: .9, emissive: lin(hex), emissiveIntensity: k || .12 }), cloth = matte(P.accent), F = S.face;
  const M = { skin: skinMaterial(P, S, C.shape), cloth };
  const group = new THREE.Group(); group.name = name;
  const hop = new THREE.Group(); group.add(hop);          // leaves the ground in a jump; squash and stretch happen here

  /* bones */
  const bone = (parent, at) => { const b = new THREE.Bone(); b.userData.at = at; const p = parent.userData.at || [0, 0, 0]; b.position.set(at[0] - p[0], at[1] - p[1], at[2] - p[2]); parent.add(b); return b; };
  const flip = a => [-a[0], a[1], a[2]];
  const hips = bone(hop, [0, S.hip, 0]), head = bone(hips, [0, S.neck, 0]);
  const arms = [bone(hips, S.shoulder), bone(hips, flip(S.shoulder))], legs = [bone(hop, S.leg), bone(hop, flip(S.leg))], ears = [bone(head, S.ear), bone(head, flip(S.ear))];
  hop.updateMatrixWorld(true);
  const mesh = new THREE.SkinnedMesh(body.g, M.skin); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; hop.add(mesh);
  mesh.bind(new THREE.Skeleton([hips, head, ...arms, ...legs, ...ears]), new THREE.Matrix4());
  /* anything pinned to a bone is still placed in whole-body coordinates */
  const pin = b => { const g = new THREE.Group(); g.position.fromArray(b.userData.at).negate(); b.add(g); return g; };
  const onHead = pin(head), onBody = pin(hips);

  /* a patch of face that follows the skin exactly */
  function patch(cx, cy, hw, hh, unit, mat, order) {
    const nx = 16, ny = 14, pos = [], nor = [], mp = [], idx = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = cx + lerp(-hw, hw, i / nx), y = cy + lerp(-hh, hh, j / ny), z = front(x, y), n = body.slope(x, y, z); pos.push(x + n[0] * .006, y + n[1] * .006, z + n[2] * .006); nor.push(...n); mp.push((x - cx) / unit, (y - cy) / unit); if (i < nx && j < ny) { const a = j * (nx + 1) + i, b = a + nx + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('mp', new THREE.Float32BufferAttribute(mp, 2)); g.setIndex(idx);
    const m = new THREE.Mesh(g, mat); m.renderOrder = order; onHead.add(m); return m;
  }
  const dark = { value: lin(P.dark) };
  const eyes = F.eyes.map(([x, y, k]) => {
    const s = x < 0 ? -1 : 1, z = (k || 1) * F.eyeSize;
    const u = { uSide: { value: s }, uE: { value: new THREE.Vector4(1, 0, 1, 0) }, uLook: { value: new THREE.Vector2() }, uGlint: { value: -1 }, uDark: dark, uDeep: { value: lin(P.irisDeep) }, uIris: { value: lin(P.iris) }, uGlow: { value: lin(P.irisGlow) } };
    patch(x, y, 1.056 * z, 1.228 * z, z, decal('uniform float uSide,uGlint;uniform vec4 uE;uniform vec2 uLook;uniform vec3 uDark,uDeep,uIris,uGlow;', EYE, u, 'eye'), 3);
    return { s, u, late: rand(0, .035) };
  });
  const mu = F.mouthSize;
  const mouthU = { uM: { value: new THREE.Vector4(.4, .3, 0, 0) }, uN: { value: new THREE.Vector3(0, 0, F.nose) }, uDark: dark, uIn: { value: lin(P.mouth) }, uTongue: { value: lin(P.tongue) } };
  patch(0, F.mouthY, .595 * mu, .476 * mu, mu, decal('uniform vec4 uM;uniform vec3 uN,uDark,uIn,uTongue;', MOUTH, mouthU, 'mouth'), 4);
  /* brows: two short soft strokes */
  const browMat = matte(P.brow, .15);
  const brows = [1, -1].map(s => { const [bx, y, bw] = F.brow, x = bx * s, z = front(x, y), b = new THREE.Group(); b.position.set(x, y, z - .002); b.rotation.y = .32 * s; const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), browMat); m.scale.set(bw, bw * .26, .022); b.add(m); onHead.add(b); return { b, s, y }; });

  /* skin: what Buddy wears. Only this part changes between skins */
  let tails = [];
  const SKINS = {
    classic() {
      const nu = 44, nv = 10, pos = [], idx = [];
      for (let i = 0; i < nu; i++) { const a = i / nu * Math.PI * 2; for (let j = 0; j < nv; j++) { const b = j / nv * Math.PI * 2, R = .385 + .012 * Math.sin(a * 6 + 1) + Math.cos(b) * .088; pos.push(Math.sin(a) * R * 1.06, 1.045 - .035 * Math.cos(a) + Math.sin(b) * (.105 + .010 * Math.sin(a * 5)), Math.cos(a) * R * .98 + .02); const p = i * nv + j, q = ((i + 1) % nu) * nv + j, r = i * nv + (j + 1) % nv, t = ((i + 1) % nu) * nv + (j + 1) % nv; idx.push(p, q, r, q, t, r); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const put = (geo, parent) => { const m = new THREE.Mesh(geo, M.cloth); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
      put(g, onBody);
      const kx = .215, ky = .975, kz = .435, k = put(new THREE.SphereGeometry(1, 14, 10), onBody); k.position.set(kx, ky, kz); k.scale.set(.095, .085, .07);
      for (const [r, len, w] of [[-.20, .32, .085], [.34, .25, .075]]) { const t = new THREE.Group(); t.position.set(kx, ky - .03, kz + .01); t.rotation.z = r; onBody.add(t); put(blob(12, 10, (a, v) => { const e = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(2 * v - 1), 8))); return [Math.sin(a) * lerp(.045, w, smooth(0, .75, v)) * e, -len * v, Math.cos(a) * .032 * e + .03 * v]; }), t); tails.push({ g: t, r }); }
    }
  };
  const parts = {};
  const kit = { parts, P, M, matte, front, onHead, onBody, onHand: [pin(arms[0]), pin(arms[1])], tails, add(geo, mat, parent, cast) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast !== false; m.receiveShadow = true; parent.add(m); return m; } };
  if (S.gear) S.gear(kit); if (EXTRAS[name]) EXTRAS[name](kit, skin);
  if (!S.gear) (SKINS[skin] || SKINS.classic)();

  const HAND = S.hand || { milo: [.56, 1.13, .14], ruby: [.87, .64, .21], finn: [.86, .66, .16], lola: [.41, 1.02, .60], max: [.72, .64, .10], ivy: [.565, .665, .17], juniper: [.585, .755, .07], pocket: [.60, .62, .09], grumbo: [1.07, .44, .16], zib: [.60, .71, .14] }[C.shape] || [.70, .69, .09];
  const BEL = S.belly || [0, S.neck * .64, .26, .42], mouthAt = [0, F.mouthY, front(0, F.mouthY)], grip = new THREE.Group(); onBody.add(grip); let held = null, heldW = .2, heavy = false, pull = 1; const pullFrom = new THREE.Vector3(), pullQ = new THREE.Quaternion();
  if (parts.lid) parts.lid.userData.y = parts.lid.position.y;
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shadowTexture(), color: new THREE.Color(P.dark), transparent: true, opacity: .5, depthWrite: false }));
  contact.position.y = .012; contact.renderOrder = 1; group.add(contact);

  /* ---------- the emotion engine ---------- */
  const cur = Object.assign({}, MOODS.happy, MOODS[C.rest]);
  let from = Object.assign({}, cur), to = cur, mix = 1, mixTime = .3, mood = C.rest;
  let time = rand(0, 10), blink = -1, nextBlink = rand(1, 3), twice = false, glance = { x: 0, y: 0 }, nextGlance = rand(1.5, 3);
  let breath = rand(0, 6), breathRate = 1.7, eyeX = 0, eyeY = 0, yaw = 0, voice = 0, nod = 0;
  let gait = 0, gaitTo = 0, step = 0, stepRate = 0, chat = 0, chatOn = false, float = S.hover ? 1 : 0, float2 = C.fly ? 1 : 0;
  let sq = 0, sqV = 0, air = -1, airH = 0, nextJump = 0, height = 0, earV = 0, earA = 0, side = -1;
  const tmp = new THREE.Vector3(); let target = null;

  let idleOff = 0; const X = Object.assign({}, REST), Y = Object.assign({}, REST); let act = null, touchAt = null, touchW = 0, shuffling = false, base = { bloat: 0 }, tearOn = 0, tearT = 0; const gazeAt = new THREE.Vector3(); let gazing = 0;
  const q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), vA = new THREE.Vector3(), vB = new THREE.Vector3(), vC = new THREE.Vector3(), restDir = [1, -1].map(s => new THREE.Vector3((HAND[0] - S.shoulder[0]) * s, HAND[1] - S.shoulder[1], HAND[2] - S.shoulder[2])), armLen = restDir[0].length(); restDir.forEach(v => v.normalize());
  const spotOf = (n, s, w) => { const c = S.cheek, bz = BEL[2] + BEL[3] * .42 + X.bloat * BEL[3] * .4; return { belly: [.17 * s + w, BEL[1] + .02, bz], mouth: [.09 * s, F.mouthY - .02, mouthAt[2] + .08], eye: s > 0 ? [F.eyes[0][0] + w, F.eyes[0][1] - .06, front(F.eyes[0][0], F.eyes[0][1]) + .04] : null, hug: [-.12 * s, BEL[1] + .18, BEL[2] + BEL[3] * .75], chest: [.14 * s + w * s, BEL[1] + .26, BEL[2] + BEL[3] * .72], head: s > 0 ? [S.cheek[0] * .7 + w, F.brow[1] + .22, .12] : null, ears: [(S.cheek[0] + .34) * s, F.eyes[0][1] + .08, .10] }[n]; };
  const me = {
    parts, face(m) { if (m !== mood) face(m); }, kick(v) { sqV += v; earV -= v * 2; }, fx(n, d) { if (api.onfx) api.onfx(n, d); }, gaze(p) { gazeAt.copy(p); gazing = .15; }, touch(n, w) { touchAt = n; touchW = w; }, shuffle(v) { shuffling = v; }, hot(v) { M.skin.userData.u.uHot.value = v; }, glow(v) { M.skin.userData.u.uGlowK.value = v; }, fan(o, w) { if (parts.fan) parts.fan.children.forEach(f => { f.rotation.z = -f.userData.a * lerp(.16, 1.32, o) + w * (1 + Math.abs(f.userData.a) * 3); f.scale.setScalar(lerp(.62, 1, o)); f.rotation.x = lerp(-1.05, 0, o); }); }, tears(k) { tearOn = k; },
    tint(n) { M.skin.userData.u.uTint.value.set(['#ffffff', '#ffb3e0', '#fff29a', '#b9ffb0', '#ffb08a', '#d7b8ff'][n]); },
    take(item, hv) { held = item; heavy = !!hv; heldW = item.userData.w || .2; item.updateWorldMatrix(true, false); const p = item.getWorldPosition(vA), q = item.getWorldQuaternion(q0); grip.updateWorldMatrix(true, false); const inv = new THREE.Matrix4().copy(grip.matrixWorld).invert(); pullFrom.copy(p).applyMatrix4(inv); grip.getWorldQuaternion(q1); pullQ.copy(q1.invert()).multiply(q); const ws = item.getWorldScale(vB).x; grip.add(item); grip.getWorldScale(vC); item.scale.setScalar(ws / vC.x); item.userData.s0 = item.scale.x; pull = 0; },
    bite(k) { if (!held) return; if (k <= 0) { grip.remove(held); const h = held; held = null; if (h.userData.eaten) h.userData.eaten(); } else held.scale.setScalar(held.userData.s0 * k); },
    drop() { const h = held; held = null; if (h && api.ondrop) api.ondrop(h, null); }, fling(to) { const h = held; held = null; if (h && api.ondrop) api.ondrop(h, to || null); }
  };
  function face(m) {
    if (m === mood) return;
    from = Object.assign({}, cur); to = Object.assign({}, MOODS.happy, MOODS[m]); mix = 0; mixTime = rand(.22, .38); mood = m;
    if (m === 'excited') nextJump = .10;
    if (m === 'listening') { sqV += .9; earV += 5; }        // a small perk up
  }
  function jump(h) { if (air < 0 && !calmQuery.matches) { air = 0; airH = h; } }

  function update(dt, camera, light) {
    dt = Math.min(dt, .05); time += dt;
    const calm = calmQuery.matches;
    if (mix < 1) { mix = Math.min(1, mix + dt / mixTime); const e = mix * mix * (3 - 2 * mix); for (const k in cur) cur[k] = lerp(from[k], to[k], e); }

    /* the action on stage */
    Object.assign(Y, REST); touchAt = null; tearOn = 0; if (held) { Y.hold = 1; if (heavy) { Y.bend = -.14; Y.sink = .25; } } Y.bloat = base.bloat;
    if (act) { const a = act; a.t += dt; const b0 = Y.bloat; Y.bloat = 0; a.def.run(a.t, Y, a.o, me); Y.bloat += b0; if (act === a && (a.t >= a.def.time || a.o.done)) finish(); }
    for (const k in REST) { const fast = k === 'spin' || k === 'size'; X[k] = fast ? Y[k] : lerp(X[k], Y[k], 1 - Math.exp(-dt * (k === 'hold' || k === 'lay' ? 14 : 22))); }
    { const u = M.skin.userData.u; u.uBloat.value = X.bloat; u.uPuff.value.set(X.puffL, X.puffR); }
    if (tearOn && (tearT -= dt) < 0) { tearT = .05 / tearOn; me.fx('tear'); }

    /* blink, glance and breathe at uneven gaps */
    nextBlink -= dt; let shut = 0;
    if (blink < 0 && nextBlink <= 0 && !calm) blink = 0;
    if (blink >= 0) { blink += dt / .18; shut = Math.pow(Math.sin(clamp(blink, 0, 1) * Math.PI), .7); if (blink >= 1) { blink = -1; twice = !twice && Math.random() < .18; nextBlink = twice ? .09 : rand(1.6, 5.2); } }
    nextGlance -= dt;
    if (nextGlance <= 0) { const away = mood === 'happy' ? .4 : 0; glance = Math.random() < away ? { x: rand(-.5, .5), y: rand(-.15, .3) } : { x: rand(-.04, .04), y: rand(-.03, .03) }; nextGlance = rand(.7, 3.2); }
    breath += dt * breathRate; if (Math.random() < dt * .2) breathRate = rand(1.4, 2.1);

    /* look at the kid (the camera) or at a target */
    let gx = 0, gy = 0;
    gazing -= dt; if (gazing > 0 || camera || target) { tmp.copy(gazing > 0 ? gazeAt : target || camera.position); group.worldToLocal(tmp); gx = clamp(Math.atan2(tmp.x, tmp.z), -1.2, 1.2); gy = Math.atan2(tmp.y - F.eyes[0][1], Math.hypot(tmp.x, tmp.z)); }
    yaw = lerp(yaw, gx * .8 + glance.x * .30, 1 - Math.exp(-dt * 4)); nod = lerp(nod, gy * .5 + glance.y * .25, 1 - Math.exp(-dt * 4));
    eyeX = lerp(eyeX, clamp(gx - yaw - cur.twist + glance.x, -.5, .5), 1 - Math.exp(-dt * 16));
    eyeY = lerp(eyeY, clamp(gy - nod + glance.y + cur.lean, -.35, .4), 1 - Math.exp(-dt * 16));

    /* jumps: squash, stretch, land, wobble */
    if (mood === 'excited') { nextJump -= dt; if (nextJump <= 0 && air < 0) { jump(rand(.30, .50)); nextJump = rand(1.0, 1.8); } }
    let stretch = 0, tuck = 0; height = 0;
    if (air >= 0) {
      air += dt; const pre = .13, fly = .26 + airH * .55;
      if (air < pre) stretch = -.15 * Math.sin(air / pre * Math.PI * .5);
      else if (air < pre + fly) { const t = (air - pre) / fly; height = airH * 4 * t * (1 - t); stretch = lerp(.13, .04, Math.sin(t * Math.PI)); tuck = Math.sin(t * Math.PI); sq = stretch; sqV = 0; }
      else { air = -1; sq = -.05; sqV = -2.3; earV -= 7; }
    }
    sqV += (-sq * 210 - sqV * 13) * dt; sq += sqV * dt;
    const bob = calm ? 0 : cur.bob * Math.abs(Math.sin(time * 7.5)) * .035 * (air < 0 ? 1 : 0), br = Math.sin(breath);
    /* walk, drawn the way animators time a human walk: contact, down, passing, up.
       The body dips just after each foot lands and rises as the legs pass, the arms
       swing against the legs, shoulders twist against hips, and the head and ears drag. */
    gait = lerp(gait, shuffling ? .8 : gaitTo, 1 - Math.exp(-dt * 9)); step += (shuffling ? 11 : stepRate) * dt;
    const W = gait * (1 - float), sw = Math.sin(step), dip = -Math.cos(step * 2 - .55), run = smooth(1.05, 1.7, gait);
    chat = lerp(chat, chatOn ? .35 + .65 * Math.abs(Math.sin(time * 9.1) * Math.sin(time * 5.3 + 1)) : 0, 1 - Math.exp(-dt * 20));
    const shake = calm ? 0 : cur.shake * Math.sin(time * 38) * .022, pant = cur.pant * Math.sin(time * 6.2);
    const now = (air >= 0 ? stretch : sq + W * dip * .028) + X.sq, sy = clamp(1 + now - bob * .8, .70, 1.26), sx = 1 / Math.sqrt(sy);
    const hold = X.hold, LAY = X.lay, SIT = X.sit, drop = X.sink * S.hip * .34; hop.rotation.set(0, X.spin, X.side); hop.scale.set(sx * X.size, sy * X.size, sx * X.size); hop.position.set(shake, X.rise + height + W * (.03 + run * .05) * Math.max(0, dip) + float * (.32 + Math.sin(time * 1.7) * .07) * (1 - X.lay) - cur.sink * .10, 0);
    if (chatOn) { hips.userData.n = Math.sin(time * 4.3) * .03; }
    hips.scale.set(1 + br * .010 + pant * .02, 1 + br * .008 + pant * .02, 1 + br * .014 + pant * .03);
    hips.rotation.set(cur.lean * .55 + W * (.09 + run * .10) + pant * .03, yaw * .35 + cur.twist * .4 - W * sw * .16, cur.tilt * .35 + W * sw * .045);
    hips.position.z = cur.lean * .10 - SIT * .06; hips.position.y = lerp(S.hip - drop, S.hip * .55 + .10, LAY) - SIT * S.hip * .52; hips.rotation.x += X.bend + LAY * 1.32 - SIT * .12; hips.rotation.y *= 1 - LAY;
    head.rotation.set(cur.lean * .45 - nod * .6 - now * .5 - W * (.06 + .05 * Math.cos(step * 2 - 1.5)) + (chatOn ? Math.sin(time * 5.1) * .035 : 0), yaw * .65 + cur.twist * .6 + W * sw * .10, cur.tilt * .8 - W * sw * .05 + (mood === 'listening' ? Math.sin(time * 1.3) * .025 : 0));
    head.position.y = S.neck - S.hip + br * .008; head.rotation.x += X.nod - X.bend * .55 - LAY * 1.22; head.rotation.y += X.turn; head.rotation.z += X.tip; head.position.z = LAY * -.02;

    /* face */
    if (light) side = lerp(side, light.side < 0 ? -1 : 1, 1 - Math.exp(-dt * 3));
    for (const e of eyes) { e.u.uE.value.set(clamp(cur.lids - e.late * 2, 0, 1) * (1 - shut) * (1 - clamp(X.shut, 0, 1)), cur.arch, cur.pupil, cur.slant); e.u.uLook.value.set(eyeX * .55, eyeY * .5); e.u.uGlint.value = side; }
    for (const b of brows) { b.b.position.y = b.y + cur.browY * .06 + (b.s > 0 ? cur.browLift * .07 : 0) - shut * .012; b.b.rotation.z = -cur.browTilt * b.s; }
    voice = lerp(voice, 0, 1 - Math.exp(-dt * 10));
    const flap = mood === 'excited' && !calm ? Math.sin(time * 9) * .05 : 0;
    mouthU.uM.value.set(lerp(cur.mouthW, .20 + .05 * Math.sin(time * 3.7), chat * .5) + X.open * .13 + X.wide * .10, cur.smile, Math.max(0, cur.open + flap * cur.open + pant * .05, chat * .30, X.open * .60), lerp(lerp(cur.round, .45, chat * .6), .34, clamp(X.open * 1.4 - X.wide, 0, 1))); mouthU.uN.value.set(cur.smirk, cur.tongue, F.nose);
    M.skin.userData.u.uCheekOn.value = cur.cheek;

    /* arms, legs, ears and scarf follow a beat behind */
    const flail = calm ? 0 : cur.bob * Math.sin(time * 15) * .13;
    const bird = S.face.beak, flapA = C.fly ? (.15 + Math.sin(time * (gait > .1 ? 24 : 17)) * .85) * float2 : 0;
    arms.forEach((a, i) => { a.scale.setScalar(1); const s = i ? -1 : 1, out = (s > 0 ? cur.armR + X.aR : cur.armL + X.aL) + flapA, f = s > 0 ? cur.armRf + X.fR : cur.armLf + X.fL; const swing = W * sw * s * (.62 + run * .35) * -1; a.rotation.set(f + swing, -s * (Math.max(0, out) * .55 + W * .25), (out - W * .30 + (chatOn ? Math.max(0, Math.sin(time * 2.3 + s)) * .35 : 0) + br * .03 + flail * s - now * 1.1) * s); });
    /* hands go exactly where the action needs them: on the thing being held, or on a spot */
    { const gy0 = lerp(BEL[1] + .10, F.mouthY - .04, clamp(X.up, 0, 1)) + Math.min(0, X.up) * .45, gz = lerp(BEL[2] + BEL[3] * .75 + heldW * .8 + Math.max(0, X.bloat) * .2, mouthAt[2] + .08 + heldW * .55, clamp(X.up, 0, 1)); grip.position.set(X.hx, gy0 + X.hy, gz + X.hz);
      if (held && pull < 1) { pull = Math.min(1, pull + dt / .34); const e = pull * pull * (3 - 2 * pull); held.position.copy(pullFrom).multiplyScalar(1 - e); held.quaternion.copy(pullQ).slerp(q0.identity(), e); } else if (held) { held.position.set(0, 0, 0); held.quaternion.identity(); }
      const aim = (i, p, k) => { const s = i ? -1 : 1, a = arms[i]; vB.set(p[0] - S.shoulder[0] * s, p[1] - S.shoulder[1], p[2] - S.shoulder[2]); const L = vB.length(); vB.normalize(); q0.setFromUnitVectors(restDir[i], vB); a.quaternion.slerp(q0, k); a.scale.setScalar(lerp(1, clamp(L / armLen, .85, 1.42), k)); };
      if (hold > .02) for (let i = 0; i < 2; i++) { const s = i ? -1 : 1; aim(i, [grip.position.x + (heldW + .03) * s, grip.position.y - .02, grip.position.z - .04], hold); }
      if (X.reach > .02) { if (act && act.o.at && !touchAt) { onBody.worldToLocal(vC.copy(act.o.at)); for (let i = 0; i < 2; i++) aim(i, [vC.x + .14 * (i ? -1 : 1), vC.y, vC.z], X.reach); } else if (touchAt) for (let i = 0; i < 2; i++) { const p = spotOf(touchAt, i ? -1 : 1, touchW); if (p) aim(i, p, X.reach); } } }
    legs.forEach((l, i) => { const s = i ? -1 : 1; const lift = Math.max(0, -Math.cos(step) * s); const kick = s > 0 ? X.kR : X.kL; l.rotation.set(tuck * .45 * (s > 0 ? 1 : -.5) + W * sw * s * (.62 + run * .25) + W * lift * .35 + kick + LAY * 1.35 - SIT * 1.45, 0, tuck * .15 * s); l.position.y = lerp(S.leg[1] + W * lift * .10 + (LAY < .5 ? Math.min(0, kick) * -.10 : 0), S.hip * .42, LAY) - SIT * S.leg[1] * .45; l.position.z = -LAY * S.hip * .55 + SIT * .10; l.scale.y = 1 - clamp(X.sink, 0, 1.2) * .30 * (1 - LAY); });
    if (parts.beakUp) { const o = clamp(cur.open * 1.2 + X.open + chat * .7, 0, 1); parts.beakUp.rotation.x = -o * .35; parts.beakLow.rotation.x = o * .55; }
    earV += (-earA * 150 - earV * 9 - (now * 60) - W * dip * 9) * dt; earA = clamp(earA + earV * dt, -.6, .5);
    ears.forEach((e, i) => { const s = i ? -1 : 1; e.rotation.set(-.06 * cur.ear + earA * .25 - W * (.16 + run * .25) + Math.sin(time * 1.6 + i * 1.7) * .035, 0, (-.10 + .20 * (1 - cur.ear) - earA * .7 - voice * .10 + Math.sin(time * 1.35 + i * 2.2) * .055 + Math.pow(Math.max(0, Math.sin(time * .83 + i * 2.6)), 24) * Math.sin(time * 26) * .10) * -s); });
    tails.forEach((t, i) => { t.g.rotation.z = t.r + Math.sin(time * 2.1 + i * 2) * .06; t.g.rotation.x = -clamp(sq * 2.5 + tuck * .8, -.3, .9) - .10 + Math.sin(time * 1.6 + i) * .04 + W * .35; });
    const near = (1 - clamp((height + X.rise) / 1.1, 0, .75)) * (1 - float * .35);
    contact.scale.set(1.75 * (S.wide || 1) * X.size * (1 + LAY * .35) * lerp(.75, 1, near), 1, 1.35 * (S.wide || 1) * X.size * (1 + LAY * .8) * lerp(.75, 1, near)); contact.material.opacity = .50 * near;
  }

  function finish() { const a = act; act = null; if (a) { if (a.def.end) a.def.end(a.o, me); shuffling = false; if (!a.keep) face(C.rest); a.ok(true); } }
  const api = {
    /* play('eat'), play('sleep'), play('pickup', { item, at, h }). Resolves when the action ends. */
    play(n, o) { const def = ACTS[n]; if (!def) return Promise.resolve(false); if (act) finish(); return new Promise(ok => { act = { name: n, def, o: o || {}, t: 0, ok }; idleOff = 0; }); },
    stop() { if (act) finish(); }, get acting() { return act ? act.name : null; }, get playing() { return act; }, get held() { return held; }, give(item, hv) { me.take(item, hv); }, lose() { const h = held; if (h) grip.remove(h); held = null; return h; },
    set bloat(v) { base.bloat = v; }, get bloat() { return base.bloat; }, set flying(v) { float2 = v ? 1 : 0; }, parts, onfx: null, ondrop: null, headAt(v) { return head.localToWorld((v || new THREE.Vector3()).set(0, F.mouthY - S.neck, mouthAt[2])); }, topAt(v) { return head.localToWorld((v || new THREE.Vector3()).set(0, S.max[1] - S.neck - .25, 0)); }, eyeAt(i, v) { const e = F.eyes[i]; return head.localToWorld((v || new THREE.Vector3()).set(e[0], e[1] - S.neck - .05, front(e[0], e[1]) + .03)); },
    name, group, update, jump,
    setMood(event) { const m = event in REACTIONS ? (REACTIONS[event] || C.rest) : (MOODS[event] ? event : null); if (m) face(m); return mood; },
    hear(level) { voice = Math.max(voice, clamp(level, 0, 1)); },
    lookAt(v) { target = v || null; },
    /* speed in world units a second; feet keep pace with the ground */
    walk(speed) { gaitTo = speed < .05 ? 0 : clamp(.55 + speed * .30, 0, 1.8); stepRate = speed / (C.stride || 1.35) * Math.PI * 2; },
    talk(on) { chatOn = !!on; },
    land() { air = -1; sq = -.07; sqV = -2.8; earV -= 8; }, spring(v) { sqV += v; },
    wear(hex) { M.cloth.color.copy(lin(hex)); M.cloth.emissive.copy(M.cloth.color); },
    get mood() { return mood; },
    get triangles() { let n = 0; group.traverse(o => { if (o.geometry) n += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; }); return n; }
  };
  me.fan(.55, 0); group.scale.setScalar(C.size || 1); everyone.push(api);
  return api;
}
function setMood(event) { everyone.forEach(c => c.setMood(event)); }

/* ==========================================================================
   createWorld(scene, timeOfDay)
   ========================================================================== */
/* one row per moment of the day. Colours blend from row to row. */
const DAY = [
  /* hour, sky top,  middle,   horizon,   light,    power, fill sky, fill ground, fill, cloud lit, cloud shade, stars, rim */
  [0,    '#1B2550', '#2E3F7C', '#6272AE', '#A9C2FF', .56, '#7C90D4', '#465688', .66, '#7F90CC', '#46558F', 1,  .55],
  [4.8,  '#1F2B5A', '#3A4A8A', '#7C82B8', '#A9C2FF', .56, '#7C90D4', '#465688', .66, '#8794CC', '#4C5A95', 1,  .55],
  [6.3,  '#5C86CF', '#F0B4B4', '#FFD9B0', '#FFC79A', .72, '#B7C6F0', '#A58F7A', .52, '#FFE3CF', '#D79DB4', .1, .70],
  [8.5,  '#3E9BEA', '#8CCBF7', '#E4F4F4', '#FFE9C4', .92, '#CBE6FF', '#A9C77F', .50, '#FFFFFF', '#B7D3EE', 0,  .85],
  [12.5, '#2F8FE8', '#78C0F6', '#DDF1F8', '#FFF6E2', .98, '#CFE8FF', '#A9C77F', .50, '#FFFFFF', '#B4D4F2', 0,  .85],
  [16,   '#3C90DA', '#97C9E8', '#FBE6B8', '#FFDDA0', .98, '#CFE0F5', '#B9B070', .48, '#FFF8E6', '#D8BFB4', 0,  .85],
  [17.6, '#4B7FC8', '#F2B48C', '#FFD48A', '#FFB873', .94, '#C6C4E6', '#B58F68', .50, '#FFE3B8', '#D98F8C', 0,  .85],
  [18.6, '#3F56A6', '#E07F8E', '#FFB27A', '#FF9E72', .74, '#A8A2DC', '#8F6F78', .54, '#FFC3A0', '#A865A0', .15,.80],
  [19.6, '#26356F', '#6A5AA6', '#D98CA0', '#B6B4FF', .50, '#7F88D0', '#4A4A7C', .56, '#A99AD0', '#5D5499', .7, .60],
  [21,   '#1B2550', '#2E3F7C', '#6272AE', '#A9C2FF', .56, '#7C90D4', '#465688', .66, '#7F90CC', '#46558F', 1,  .55],
  [24,   '#1B2550', '#2E3F7C', '#6272AE', '#A9C2FF', .56, '#7C90D4', '#465688', .66, '#7F90CC', '#46558F', 1,  .55]
];
const pathX = z => Math.sin(z * .20) * 2.1 * smooth(1.5, 9, Math.abs(z)) + (z < 0 ? smooth(4, 30, -z) * 4 : 0);
const homeEdge = (x, z) => Math.min(Math.abs(x - pathX(z)) - .78, Math.hypot(x * .74, z - .1) - 1.45);
const homeHeight = (x, z) => {
  const r = Math.hypot(x, z + 2), far = smooth(8, 46, r), away = smooth(1, 7, Math.abs(x - pathX(z)));
  return far * (2.6 * Math.sin(x * .085 + 1.1) * Math.cos(z * .07 + .4) + 1.7 * Math.sin(x * .16 - z * .05) + 2.2 + smooth(34, 72, r) * 5.5) * lerp(.55, 1, away);
};

/* opt.trail = { far, spots: [[x offset from path, z, radius], ...] } stretches the
   world into a long walk with level clearings along it */
function createWorld(scene, timeOfDay, opt) {
  const trail = opt && opt.trail, midZ = trail ? -trail.far / 2 : 0;
  const spots = trail ? trail.spots.map(([dx, z, r]) => [pathX(z) + dx, z, r]) : [];
  const pathEdge = trail ? (x, z) => { let d = Math.abs(x - pathX(z)) - .95; for (const c of spots) d = Math.min(d, Math.hypot(x - c[0], z - c[1]) - c[2]); return d; } : homeEdge;
  const heightAt = trail ? (x, z) => {
    const rise = smooth(-16, -trail.far + 14, z) * 2.4, side = smooth(1.2, 13, pathEdge(x, z)), r = Math.hypot(x, z - midZ);
    return rise * lerp(1, .8, side) + side * (1.7 * Math.sin(x * .085 + 1.1) * Math.cos(z * .07 + .4) + 1.2 * Math.sin(x * .16 - z * .05) + 1.5) + smooth(38, 80, r) * 7 * smooth(6, 26, Math.abs(x - pathX(clamp(z, -trail.far, 8))) + Math.max(0, z - 8) + Math.max(0, -trail.far - z));
  } : homeHeight;
  const W = PALETTES.world, root = new THREE.Group(); root.name = 'world'; scene.add(root);
  const T = { value: 0 }, windU = { value: calmQuery.matches ? .25 : 1 }, R = seeded(20), rr = (a, b) => a + R() * (b - a);
  scene.fog = new THREE.Fog(0xffffff, 22, 135);

  /* lights: warm key sun with soft shadows, cool rim from behind, sky and ground fill */
  const sun = new THREE.DirectionalLight(0xffffff, 1), rim = new THREE.DirectionalLight(lin('#8FC8FF'), .35), fill = new THREE.HemisphereLight(0xffffff, 0xffffff, .5);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 3.5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .028;
  const sc = sun.shadow.camera; sc.left = -4; sc.right = 4; sc.top = 4.5; sc.bottom = -3; sc.near = 1; sc.far = 30; sc.updateProjectionMatrix();
  rim.position.set(1.5, 3.2, -5); root.add(sun, sun.target, rim, fill);

  /* sky */
  const skyU = { uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSunCol: { value: new THREE.Color() }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uMoon: { value: new THREE.Vector3(0, -1, 0) }, uNight: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(140, 32, 24), new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 vD;uniform vec3 uTop,uMid,uHor,uSunCol,uSun,uMoon;uniform float uNight;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec3 d=normalize(vD);float y=max(d.y,0.);
        vec3 c=mix(uHor,uMid,smoothstep(0.,.22,y));c=mix(c,uTop,smoothstep(.12,.62,y));
        float s=dot(d,normalize(uSun)),day=1.-uNight;
        c=mix(c,uSunCol,day*(.50*pow(max(s,0.),22.)+.28*pow(max(s,0.),5.)*(1.-y)));
        c=mix(c,mix(uSunCol,vec3(1.,.985,.90),.72),day*smoothstep(.9972,.9979,s));
        vec3 md=normalize(uMoon);float m=dot(d,md);
        vec3 mr=normalize(cross(vec3(0.,1.,0.),md)),mu=cross(md,mr);vec2 q=vec2(dot(d,mr),dot(d,mu))/.046;
        float disc=1.-smoothstep(.97,1.01,length(q)),bite=1.-smoothstep(.93,1.0,length(q-vec2(.46,.20)));
        c+=uNight*vec3(.20,.22,.32)*pow(max(m,0.),160.);
        c=mix(c,vec3(1.,.965,.84),uNight*clamp(disc-bite,0.,1.));
        gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1.);}` }));
  sky.renderOrder = -10; sky.frustumCulled = false; root.add(sky);

  /* stars */
  const starGeo = new THREE.BufferGeometry(); { const p = [], k = []; for (let i = 0; i < 620; i++) { const a = R() * Math.PI * 2, y = Math.pow(R(), 1.7) * .92 + .05, r = Math.sqrt(1 - y * y); p.push(Math.cos(a) * r * 130, y * 130, Math.sin(a) * r * 130); k.push(R()); } starGeo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); starGeo.setAttribute('k', new THREE.Float32BufferAttribute(k, 1)); }
  const starU = { uT: T, uOn: { value: 0 }, uPx: { value: 1 } };
  const stars = new THREE.Points(starGeo, new THREE.ShaderMaterial({ uniforms: starU, transparent: true, depthWrite: false, fog: false,
    vertexShader: 'attribute float k;uniform float uT,uPx;varying float vA;void main(){vA=.55+.45*sin(uT*(.6+k*1.6)+k*40.);gl_PointSize=(2.6+k*k*k*5.4)*uPx;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float uOn;varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.97,.86,uOn*vA*(1.-smoothstep(.25,.5,d)));}' }));
  stars.renderOrder = -9; stars.frustumCulled = false; root.add(stars);

  /* puffy clouds */
  const cloudU = { uLit: { value: new THREE.Color() }, uShade: { value: new THREE.Color() }, uHor: skyU.uHor, uDir: { value: new THREE.Vector3(0, 1, 0) } };
  const cloudMat = new THREE.ShaderMaterial({ uniforms: cloudU, fog: false,
    vertexShader: 'varying vec3 vN;varying float vY,vH;void main(){mat4 m=modelMatrix*instanceMatrix;vN=normalize(mat3(m)*normal);vec4 w=m*vec4(position,1.);vH=w.y;vY=(mat3(instanceMatrix)*position+instanceMatrix[3].xyz).y;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'uniform vec3 uLit,uShade,uHor,uDir;varying vec3 vN;varying float vY,vH;void main(){float l=dot(normalize(vN),normalize(uDir))*.5+.5;float t=smoothstep(.22,.78,l*.62+smoothstep(-1.2,3.4,vY)*.42);vec3 c=mix(uShade,uLit,t);c=mix(uHor,c,smoothstep(4.,26.,vH)*.86);gl_FragColor=vec4(c,1.);}' });
  const puff = new THREE.SphereGeometry(1, 18, 12), clouds = [], O = new THREE.Object3D();
  [[-34, 19, -76, 1.15], [-6, 27, -88, .9], [27, 20, -80, 1.05], [58, 26, -66, 1.3], [-70, 25, -50, 1.2], [84, 19, -34, 1], [6, 44, -66, .9]].forEach(([x, y, z, k]) => {
    const puffs = [[0, 1.0, 0, 3.3], [-3.2, .3, .3, 2.5], [3.1, .5, -.2, 2.7], [-5.6, -.3, 0, 1.6], [5.7, -.2, .2, 1.8], [1.2, 2.2, -.4, 2.3], [-1.6, -.2, 1, 2.3], [2, -.3, 1, 2.1]];
    const m = new THREE.InstancedMesh(puff, cloudMat, puffs.length);
    puffs.forEach((p, i) => { const j = rr(.88, 1.12); O.position.set(p[0] * j, p[1] * j, p[2]); O.scale.set(p[3] * j, p[3] * j * .82, p[3] * j * .8); O.rotation.set(0, 0, 0); O.updateMatrix(); m.setMatrixAt(i, O.matrix); });
    m.position.set(x, y, z); m.scale.setScalar(k * 1.15); m.frustumCulled = false; root.add(m); clouds.push({ m, z, v: rr(.25, .5) });
  });

  /* ground: rings that are fine near Buddy and coarse far away */
  const gm = new THREE.MeshLambertMaterial({ color: 0xffffff });
  { const nu = trail ? 144 : 96, nv = trail ? 84 : 58, pow = trail ? 1.55 : 2.1, pos = [0, heightAt(0, midZ), midZ], idx = [];
    for (let j = 1; j <= nv; j++) { const r = 118 * Math.pow(j / nv, pow); for (let i = 0; i < nu; i++) { const a = i / nu * Math.PI * 2, x = Math.cos(a) * r, z = midZ + Math.sin(a) * r; pos.push(x, heightAt(x, z), z); } }
    const at = (i, j) => 1 + (j - 1) * nu + i % nu;
    for (let i = 0; i < nu; i++) { idx.push(0, at(i + 1, 1), at(i, 1)); for (let j = 1; j < nv; j++) idx.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const gu = { a: lin(W.grassDark), b: lin(W.grass), c: lin(W.grassLight), p: lin(W.path), e: lin(W.pathEdge) };
    gm.onBeforeCompile = s => {
      for (const k in gu) s.uniforms['g' + k] = { value: gu[k] };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vW;uniform vec3 ga,gb,gc,gp,ge;
        float hh(vec2 p){p=fract(p*vec2(.3183,.3678)+.1);p+=dot(p,p+19.19);return fract(p.x*p.y*95.43);}
        float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
        float px(float z){return sin(z*.20)*2.1*smoothstep(1.5,9.,abs(z))+(z<0.?smoothstep(4.,30.,-z)*4.:0.);}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
        vec2 w = vW.xz; float n1 = ns(w * .16 + 7.), n2 = ns(w * .85), n3 = ns(w * 5.);
        vec3 gr = mix(ga, gb, smoothstep(.12, .62, n1 * .75 + n2 * .35)); gr = mix(gr, gc, smoothstep(.52, .95, n1 * .55 + n2 * .45) * .75);
        gr *= .94 + .10 * n3;
        float e = ${trail ? 'abs(w.x - px(w.y)) - .95;' + spots.map(c => `e = min(e, length(w - vec2(${c[0].toFixed(2)}, ${c[1].toFixed(2)})) - ${c[2].toFixed(2)});`).join('') + 'e +=' : 'min(abs(w.x - px(w.y)) - .78, length(vec2(w.x * .74, w.y - .1)) - 1.45) +'} (n2 - .5) * .30 + (n3 - .5) * .07;
        vec3 pa = mix(gp, ge, smoothstep(.45, .85, n2) * .45 + smoothstep(-.22, -.02, e) * .5); pa *= .96 + .07 * n3;
        diffuseColor.rgb = mix(pa, gr, smoothstep(-.03, .05, e));`);
    };
    const ground = new THREE.Mesh(g, gm); ground.receiveShadow = true; root.add(ground); }

  /* things that sway share one breeze */
  function sway(mat, amount) {
    mat.onBeforeCompile = s => { s.uniforms.uT = T; s.uniforms.uWind = windU;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT,uWind;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          { vec2 at = instanceMatrix[3].xz; float gust = .65 + .35 * sin(uT * .37 + at.x * .09);
            float k = max(0., position.y); k *= k * ${amount.toFixed(3)} * uWind * gust;
            transformed.x += k * sin(uT * 1.5 + at.x * .55 + at.y * .35); transformed.z += k * .6 * sin(uT * 1.1 + at.y * .5); }`); };
    mat.customProgramCacheKey = () => 'sway' + amount; return mat;
  }
  const dummy = new THREE.Object3D();
  function scatter(geo, mat, n, place, colour) {
    const m = new THREE.InstancedMesh(geo, mat, n), c = new THREE.Color(); let i = 0, tries = 0;
    while (i < n && tries++ < n * 40) { const p = place(i); if (!p) continue; dummy.position.set(p.x, heightAt(p.x, p.z) + (p.y || 0), p.z); dummy.rotation.set(p.rx || 0, p.ry || 0, p.rz || 0); dummy.scale.set(p.s * (p.w || 1), p.s * (p.h || 1), p.s * (p.w || 1)); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); if (colour) m.setColorAt(i, colour(i, p, c)); i++; }
    m.count = i; m.userData.full = i; m.frustumCulled = false; m.receiveShadow = true; root.add(m); return m;
  }

  /* grass tufts */
  const cA = lin(W.grassDark), cB = lin(W.grass), cC = lin(W.grassLight);
  const tuft = (() => { const pos = [], nor = [], col = [], idx = [];
    for (let b = 0; b < 5; b++) { const a = b / 5 * Math.PI * 2 + .4, out = .05 + .03 * (b % 2), lean = .13 + .05 * (b % 3), hgt = .19 + .05 * ((b * 2) % 3), w = .050, ca = Math.cos(a), sa = Math.sin(a), base = pos.length / 3;
      [[0, 1], [.55, .82], [1, 0]].forEach(([t, ww]) => { const o = out + lean * t * t; for (const s of (ww ? [-1, 1] : [0])) { pos.push(ca * o - sa * w * ww * s, hgt * t, sa * o + ca * w * ww * s); nor.push(ca * .25, .95, sa * .25); const v = lerp(.80, 1.16, t); col.push(v, v, lerp(.84, 1.02, t)); } });
      for (const [p, q, r] of [[0, 1, 2], [1, 3, 2], [2, 3, 4]]) idx.push(base + p, base + q, base + r, base + p, base + r, base + q); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); return g; })();
  const grassMat = sway(new THREE.MeshLambertMaterial({ vertexColors: true }), 1.1), grassTint = (i, p, c) => { const v = .5 + .5 * Math.sin(p.x * .55 + 2) * Math.cos(p.z * .48); return c.copy(cA).lerp(cB, clamp(v * 1.6 + rr(-.1, .2), 0, 1)).lerp(cC, clamp(v * 1.3 - .55 + rr(0, .3), 0, .75)); };
  const strips = [];
  if (!trail) strips.push(scatter(tuft, grassMat, 4600, () => { const near = R() < .5, x = near ? rr(-7, 7) : rr(-17, 17), z = near ? rr(-7, 7.5) : rr(-22, 3.5); if (pathEdge(x, z) < .10) return null; const edge = smooth(.1, .8, pathEdge(x, z)); return { x, z, ry: R() * 6.3, rx: rr(-.12, .12), s: rr(.65, 1.2) * lerp(.6, 1, edge), h: rr(.8, 1.25) }; }, grassTint));
  else for (let k = 0; k * 9 < trail.far + 14; k++) { const z1 = 9 - k * 9, m = scatter(tuft, grassMat, 1150, () => { const z = rr(z1 - 9, z1), x = pathX(z) + (R() < .7 ? rr(-7, 7) : rr(-13, 13)), e = pathEdge(x, z); return e < .10 ? null : { x, z, ry: R() * 6.3, rx: rr(-.12, .12), s: rr(.65, 1.2) * lerp(.6, 1, smooth(.1, .8, e)), h: rr(.8, 1.25) }; }, grassTint); m.userData.z = z1 - 4.5; strips.push(m); }

  /* flowers in small clumps */
  const clumps = Array.from({ length: trail ? 44 : 22 }, () => { let x, z; do { z = trail ? rr(-trail.far, 5) : rr(-11, 3); x = trail ? pathX(z) + rr(-6, 6) : rr(-9, 9); } while (pathEdge(x, z) < .35); return [x, z, Math.floor(R() * 4)]; });
  const petals = W.petals.map(lin), one = lin('#fff'), green = lin(W.leafDark), yolk = lin(W.petalCentre);
  const petalGeo = (() => { const parts = []; for (let i = 0; i < 5; i++) parts.push([new THREE.SphereGeometry(.052, 8, 5).scale(1, .42, .82).translate(.062, .016, 0).rotateY(i / 5 * Math.PI * 2).translate(0, .33, 0), one]); return merge(parts); })();
  const stalkGeo = merge([[new THREE.CylinderGeometry(.009, .013, .33, 5).translate(0, .165, 0), green], [new THREE.SphereGeometry(.036, 8, 6).scale(1, .7, 1).translate(0, .355, 0), yolk]]);
  const blooms = []; for (let i = 0; i < clumps.length * 6; i++) { const c = clumps[i % clumps.length], x = c[0] + rr(-.75, .75), z = c[1] + rr(-.6, .6); if (pathEdge(x, z) > .15) blooms.push({ x, z, ry: R() * 6, rx: rr(-.05, .28), rz: rr(-.14, .14), s: rr(.75, 1.25), k: (c[2] + (R() < .2 ? 1 : 0)) % 4 }); }
  scatter(petalGeo, sway(new THREE.MeshLambertMaterial({ vertexColors: true }), .55), blooms.length, i => blooms[i], (i, p, c) => c.copy(petals[p.k]));
  scatter(stalkGeo, sway(new THREE.MeshLambertMaterial({ vertexColors: true }), .55), blooms.length, i => blooms[i]);

  /* pebbles along the path */
  const peb = lin(W.pebble), pebWarm = lin(W.pathEdge);
  scatter(new THREE.SphereGeometry(.1, 10, 7).scale(1, .62, .85), new THREE.MeshLambertMaterial(), trail ? 190 : 90,
    () => { const z = trail ? rr(-trail.far, 6) : rr(-14, 3.4), x = trail ? pathX(z) + rr(-5, 5) : rr(-6, 8), e = pathEdge(x, z); if (e < -.28 || e > .22 || (!trail && Math.hypot(x, z) < 1.1)) return null; return { x, z, y: .01, ry: R() * 6, s: rr(.35, 1.25) }; },
    (i, p, c) => c.copy(peb).lerp(pebWarm, rr(0, .55)));

  /* toy trees and bushes */
  const lD = lin(W.leafDark), lM = lin(W.leaf), lL = lin(W.leafLight), tk = lin(W.trunk), tkD = tk.clone().multiplyScalar(.7);
  const leafy = (y0, y1) => (x, y) => { const t = (y - y0) / (y1 - y0); return lD.clone().lerp(lM, smooth(0, .55, t)).lerp(lL, smooth(.45, 1.05, t) * .85); };
  const ball = (r, x, y, z, sy) => new THREE.SphereGeometry(r, 18, 13).scale(1, sy || .9, 1).translate(x, y, z);
  const bushGeo = merge([ball(.5, 0, .32, 0), ball(.36, -.42, .22, .08), ball(.40, .40, .25, .02)].map(g => [g, leafy(-.1, .8)]));
  const homeTrees = [[-6.4, -6.5, 1.1], [7.0, -7.6, 1.2], [-13.5, -10, 1.4], [15.5, -9.5, 1.4], [-3.6, -16, 1.3], [-20, -6.2, 1.5], [22, -14, 1.5], [9, -20, 1.6], [-13, -22, 1.7], [-26, -17, 1.7], [18, -27, 1.8], [0, -29, 1.6], [-22, -27, 2], [16, -31, 1.9], [27, -26, 2]];
  const line = (n, near, far, a, b) => { const out = []; let t = 0; while (out.length < n && t++ < 900) { const z = rr(-trail.far - 6, 9), side = R() < .5 ? -1 : 1, x = pathX(z) + side * rr(near, far); if (pathEdge(x, z) < near - .6 || (z > 1 && Math.abs(x) < 5) || out.some(o => Math.hypot(o[0] - x, o[1] - z) < 2.6)) continue; out.push([x, z, rr(a, b)]); } return out; };
  const treeSpots = trail ? line(54, 4.4, 19, 1.1, 1.8) : homeTrees;
  const tint = (i, p, c) => c.setRGB(1, 1, 1).multiplyScalar(rr(.9, 1.08));
['oak', 'birch', 'pine', 'blossom', 'poplar', 'maple'].forEach((k, q, L) => { const mine = treeSpots.filter((_, i) => i % L.length === q); if (mine.length) scatter(treeGeoOf(k), sway(new THREE.MeshLambertMaterial({ vertexColors: true }), .006), mine.length, i => ({ x: mine[i][0], z: mine[i][1], s: mine[i][2] * .82, ry: R() * 6, h: rr(.92, 1.12) }), tint); });
  const homeBushes = [[-3.7, -3.6, 1.0], [4.2, -4.2, 1.15], [-6.8, -3, 1.2], [7.2, -2.6, 1.2], [-2.6, -9.5, 1.2], [6.6, -12, 1.4], [-9.5, -14, 1.6], [12, -9, 1.5]];
  const bushSpots = trail ? line(26, 2.6, 9, .8, 1.3) : homeBushes;
  scatter(bushGeo, sway(new THREE.MeshLambertMaterial({ vertexColors: true }), .03), bushSpots.length, i => ({ x: bushSpots[i][0], z: bushSpots[i][1], s: bushSpots[i][2], ry: R() * 6 }), tint);
  /* their shadows are painted on, so the live shadow map only has to cover the characters */
  const all = treeSpots.map(t => [t[0], t[1], t[2] * 3.1]).concat(bushSpots.map(t => [t[0], t[1], t[2] * 1.9]));
  const painted = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shadowTexture(), color: new THREE.Color(W.dark), transparent: true, opacity: .34, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }), all.length);
  painted.frustumCulled = false; root.add(painted);
  function paintShadows(dx, dz) { all.forEach(([x, z, s], i) => { const px = x + dx * s * .16, pz = z + dz * s * .16, e = .6; dummy.position.set(px, heightAt(px, pz) + .05, pz); dummy.rotation.set(Math.atan2(heightAt(px, pz + e) - heightAt(px, pz - e), -2 * e) + Math.PI, 0, Math.atan2(heightAt(px + e, pz) - heightAt(px - e, pz), 2 * e)); dummy.scale.set(s * 1.1, 1, s * .9); dummy.updateMatrix(); painted.setMatrixAt(i, dummy.matrix); }); painted.instanceMatrix.needsUpdate = true; }

  /* ---------- time of day ---------- */
  const a = new THREE.Color(), b = new THREE.Color(), light = { side: -.6, night: 0 };
  const sunAt = new THREE.Vector3(), focus = new THREE.Vector3(); let hour = -1, clock = false, wait = 0, lastPaint = 99;
  const now = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; };
  function apply(h) {
    h = ((h % 24) + 24) % 24; hour = h;
    let i = 0; while (i < DAY.length - 2 && h >= DAY[i + 1][0]) i++;
    const A = DAY[i], B = DAY[i + 1], t = smooth(0, 1, (h - A[0]) / (B[0] - A[0]));
    const mixHex = (k, out) => out.copy(a.set(A[k])).lerp(b.set(B[k]), t), num = k => lerp(A[k], B[k], t);
    mixHex(1, skyU.uTop.value); mixHex(2, skyU.uMid.value); mixHex(3, skyU.uHor.value); scene.fog.color.copy(skyU.uHor.value);
    mixHex(4, skyU.uSunCol.value); sun.color.copy(skyU.uSunCol.value).convertSRGBToLinear(); sun.intensity = num(5);
    mixHex(6, fill.color).convertSRGBToLinear(); mixHex(7, fill.groundColor).convertSRGBToLinear(); fill.intensity = num(8) * 1.12;
    mixHex(9, cloudU.uLit.value); mixHex(10, cloudU.uShade.value); starU.uOn.value = num(11); rimLevel.value = num(12); rim.intensity = num(12) * .5;
    const night = light.night = 1 - smooth(5.3, 6.2, h) + smooth(18.7, 19.6, h);
    const sa = (h - 5.9) / 12.9 * Math.PI, ma = (((h - 18.4) + 24) % 24) / 12 * Math.PI;
    skyU.uSun.value.set(-Math.cos(sa) * .40, Math.sin(sa) * .72 - .02, -.8); skyU.uMoon.value.set(-Math.cos(ma) * .17, .06 + Math.sin(ma) * .21, -.8); skyU.uNight.value = clamp(night, 0, 1);
    const ang = night > .5 ? ma : sa, cx = -Math.cos(clamp(ang, .35, 2.8));
    sunAt.set(cx * 7, 5.4 + 3 * Math.max(0, Math.sin(ang)), 9.5);
    light.side = clamp(cx * 1.3, -1, 1); cloudU.uDir.value.set(cx, .8, .35);
    if (Math.abs(cx - lastPaint) > .02) { lastPaint = cx; paintShadows(-cx, -.7); }
  }
  function setTime(v) { clock = v === 'clock' || v == null; apply(clock ? now() : +v); }
  setTime(timeOfDay); sun.position.copy(sunAt);

  /* ---------- quality: 2 full, 1 lighter, 0 lightest ---------- */
  let quality = 2;
  function setQuality(q, renderer) {
    quality = clamp(q, 0, 2); strips.forEach(m => { m.count = Math.round(m.userData.full * [.32, .62, 1][quality]); });
    const size = [512, 1024, 2048][quality]; if (sun.shadow.mapSize.x !== size) { sun.shadow.mapSize.set(size, size); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
    if (renderer) { const px = Math.min(window.devicePixelRatio || 1, [1, 1.4, 2][quality]); renderer.setPixelRatio(px); starU.uPx.value = px; }
  }

  return {
    root, light, setTime, setQuality, heightAt, pathX, pathEdge, sky: skyU,
    follow(p) { focus.copy(p); },
    get hour() { return hour; }, get quality() { return quality; }, get onClock() { return clock; },
    update(dt, camera) {
      dt = Math.min(dt, .1); T.value += dt; windU.value = calmQuery.matches ? .25 : 1;
      if (camera) { sky.position.copy(camera.position); stars.position.copy(camera.position); }
      for (const c of clouds) { c.m.position.x += c.v * dt * (calmQuery.matches ? .2 : 1); if (c.m.position.x > 105) c.m.position.x = -105; if (trail && camera) c.m.position.z = c.z + camera.position.z - 7; }
      if (trail && camera) for (const m of strips) { const d = m.userData.z - camera.position.z; m.visible = d < 6 && d > -34; }
      sun.position.copy(sunAt).add(focus); sun.target.position.copy(focus);
      if (clock && (wait -= dt) < 0) { wait = 5; apply(now()); }
    }
  };
}

/* createFX(scene): the little drawings that pop out of people. Hook it up with
   character.onfx = name => fx.play(character, name) */
const DRAW = { heart: ['M64 112C10 74 12 26 42 24c14 0 20 10 22 18 2-8 8-18 22-18 30 2 32 50-22 88z', '#FF6B8E'], star: ['M64 12l15 34 37 4-28 25 8 37-32-19-32 19 8-37-28-25 37-4z', '#FFC94D'], tear: ['M64 14C40 54 28 70 28 86a36 32 0 0 0 72 0c0-16-12-32-36-72z', '#8FD8FF'], bolt: ['M74 8L26 70h30l-10 50 56-68H70z', '#FFD94D'], fire: ['M64 10c26 26 40 44 36 72-4 24-20 36-36 36s-34-12-36-34c-2-16 8-26 14-36 2 10 8 14 12 14-2-22 0-36 10-52z', '#FF8A35'], spark: ['M64 8q6 50 56 56-50 6-56 56-6-50-56-56 50-6 56-56z', '#FFF3B8'], rock: ['M34 100L18 66l22-38 40-6 30 34-8 42z', '#A7A5BE'], crumb: ['M64 30a34 34 0 1 0 .1 0z', '#E2A55A'], ink: ['M64 14a46 46 0 1 0 .1 0z', '#3A3A7A'], bang: ['M50 14h28l-6 62H56zM64 86a13 13 0 1 0 .1 0z', '#FF6B5B'] };
const fxTex = {}; function fxTexture(n) { if (fxTex[n]) return fxTex[n]; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.lineJoin = x.lineCap = 'round'; if (DRAW[n]) { const p = new Path2D(DRAW[n][0]); x.strokeStyle = '#fff'; x.lineWidth = 9; x.stroke(p); x.fillStyle = DRAW[n][1]; x.fill(p); if (n === 'fire') { x.fillStyle = '#FFE48A'; x.beginPath(); x.ellipse(64, 92, 16, 20, 0, 0, 7); x.fill(); } } else if (n === 'puff') { const g = x.createRadialGradient(64, 64, 6, 64, 64, 60); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.6, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); } else if (n === 'note' || n === 'z') { const p = new Path2D(n === 'z' ? 'M36 34h56L36 94h56' : 'M48 92V26l48-10v64'); for (const [w, k] of [[24, '#fff'], [12, '#3D5BD9']]) { x.lineWidth = w; x.strokeStyle = k; x.stroke(p); } if (n === 'note') { x.fillStyle = '#3D5BD9'; for (const [a, b] of [[36, 94], [84, 82]]) { x.beginPath(); x.ellipse(a, b, 16, 12, -.4, 0, 7); x.fill(); } } } const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return (fxTex[n] = t); }
function createFX(scene) {
  const pool = Array.from({ length: 80 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, fog: false })); s.visible = false; s.renderOrder = 9; scene.add(s); return { s, t: 9, life: 0 }; }), jobs = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c3 = new THREE.Vector3(); let k = 0, clock = 0;
  const pop = (n, p, v, o) => { o = o || {}; const q = pool[k = (k + 1) % 80]; q.t = 0; q.life = o.life || 1; q.v = v; q.g = o.g || 0; q.z = o.size || .3; q.gr = o.grow || 0; q.s.material.map = fxTexture(n); q.s.material.color.set(o.color || '#fff'); q.s.material.needsUpdate = true; q.s.material.rotation = o.rot ? rand(-.6, .6) : 0; q.s.position.copy(p); q.s.visible = true; }, vec = (x, y, z) => new THREE.Vector3(x, y, z), burst = (n, p, m, w, o) => { for (let i = 0; i < m; i++) pop(n, p, vec(rand(-1, 1) * w, rand(.2, 1) * w, rand(-.2, 1) * w), o); };
  return { pop, play(ch, f) { const h = ch.headAt(a), top = ch.topAt(b), g = c3.copy(ch.group.position), s = ch.group.scale.x, later = (t, fn) => jobs.push([clock + t, fn]);
      if (f === 'tear') { const i = Math.random() < .5 ? 0 : 1; pop('tear', ch.eyeAt(i), vec((i ? -1 : 1) * rand(.8, 1.8), rand(1.2, 2), .5), { g: 7, size: .14 * s + .04, life: .6 }); } else if (f === 'heart') for (let i = 0; i < 3; i++) later(i * .16, () => pop('heart', ch.topAt(), vec(rand(-.4, .4), .8, .1), { size: .32, life: 1.3, rot: 1 })); else if (f === 'note') pop('note', top, vec(rand(-.7, .7), .9, .1), { life: 1.2, rot: 1 }); else if (f === 'zzz') pop('z', top, vec(.35, .5, .1), { life: 2, grow: .6, size: .34 }); else if (f === 'crumb') burst('crumb', h, 5, 1, { g: 6, size: .08, life: .55 });
      else if (f === 'bolt') { for (let i = 0; i < 4; i++) pop('bolt', g.clone().add(vec(rand(-1, 1) * s, 1.4 * s, .3)), vec(rand(-2, 2), rand(.5, 2), .4), { size: .6 * s, life: .45, rot: 1 }); burst('puff', h, 8, 1.4, { size: .5, life: .7, grow: .8 }); } else if (f === 'drip') pop('tear', g.clone().add(vec(rand(-.6, .6) * s, .45 * s, rand(0, .5))), vec(0, -.4, 0), { g: 5, size: .14, life: .4 }); else if (f === 'steam') for (const q of [-1, 1]) pop('puff', top.clone().add(vec(q * .5 * s, -.3 * s, 0)), vec(q * 1.1, .8, 0), { size: .34, life: .7, grow: .9 }); else if (f === 'jet') { const r = ch.group.rotation.y; pop('puff', g.clone().add(vec(Math.sin(r) * 1.3 * s, 1.2 * s, Math.cos(r) * 1.3 * s)), vec(Math.sin(r) * 1.6 + rand(-.2, .2), rand(1.6, 2.4), Math.cos(r) * 1.6), { size: .38 * s, life: .9, grow: 1.4 }); }
      else if (f === 'spark') burst('spark', top.lerp(g, .35), 7, 1.8, { size: .26, life: .9, rot: 1 }); else if (f === 'rocks') { burst('rock', g.clone().add(vec(0, .7 * s, .4 * s)), 8, 2.4, { g: 8, size: .22, life: .8, rot: 1 }); burst('puff', g, 8, 1.6, { size: .5, life: .7 }); } else if (f === 'smoke') pop('puff', h, vec(.05, .35, .7), { size: .3, life: 1.2, grow: 1, color: '#B9B4CC' }); else if (f === 'fire') { const r = ch.group.rotation.y + .95; pop('fire', h.add(vec(Math.sin(r) * .35 * s, -.05, Math.cos(r) * .3 * s)), vec(Math.sin(r) * 3.6 + rand(-.7, .7), rand(-.1, .8), Math.cos(r) * 3), { size: .30 * s, life: .55, grow: 1.6, rot: 1 }); } else if (f === 'poof' || f === 'poof2' || f === 'flour' || f === 'whoosh') burst('puff', f === 'flour' ? h : g.add(vec(0, .7 * s, 0)), 9, 1.1, { size: .6, life: .8, grow: .8 }); else if (f === 'ink') burst('ink', g.add(vec(0, .4 * s, .4)), 12, 1.5, { size: .32, life: .8, grow: .6 });
      else if (f === 'bump' || f === 'flop' || f === 'topple') { burst('puff', g.clone(), 6, 1.2, { size: .35, life: .5 }); burst('star', top, 4, 1.4, { g: 3, size: .24, life: .9 }); } else if (f === 'stamp') pop('puff', g.add(vec(rand(-.3, .3), .06, .2)), vec(rand(-.8, .8), .3, .3), { size: .22, life: .4 }); else if (f === 'hic' || f === 'want') pop('bang', top, vec(.1, .5, 0), { size: .36, life: .6 }); else if (f === 'breath') pop('puff', h, vec(.1, .25, .6), { life: 1, grow: .8 }); else if (f === 'burp') pop('puff', h, vec(0, .5, 1), { size: .4, life: 1.1, grow: .8, color: '#CDEB8A' }); },
    update(dt) { clock += dt; for (let i = jobs.length; i--;) if (jobs[i][0] <= clock) jobs.splice(i, 1)[0][1](); for (const q of pool) if (q.t < q.life) { q.t += dt; q.v.y -= q.g * dt; q.s.position.addScaledVector(q.v, dt); const u = q.t / q.life; q.s.scale.setScalar(Math.max(.001, q.z * (1 + q.gr * u) * Math.min(1, u * 8))); q.s.material.opacity = 1 - smooth(.6, 1, u); if (q.t >= q.life) q.s.visible = false; } }, clear() { pool.forEach(q => { q.t = 9; q.life = 0; q.s.visible = false; }); } };
}
/* ==========================================================================
   NATURE KIT: createNature(kind) gives one ready mesh. The list is in NATURE.
   createBackdrop(scene, name) builds a whole windy background around a clearing:
   'meadow', 'hollow' or 'orchard'.
   ========================================================================== */
const petalRing = (n, r, y, w, l, t, c, droop) => Array.from({ length: n }, (_, i) => [new THREE.SphereGeometry(1, 10, 7).scale(l, t, w).rotateZ(droop || 0).translate(r, 0, 0).rotateY(i / n * Math.PI * 2 + (y * 7 % 1)).translate(0, y, 0), lin(c)]);
const stalk = (h, r, c) => [new THREE.CylinderGeometry(r * .7, r, h, 7).translate(0, h / 2, 0), lin(c || '#4DAF5B')];
const leafy = (x, y, s, a) => [new THREE.SphereGeometry(1, 10, 6).scale(.16 * s, .022 * s, .06 * s).translate(.15 * s, 0, 0).rotateZ(.45).rotateY(a).translate(x, y, 0), lin('#5CBF6A')];
const lath = (q, n, p = q[0][1] > q[q.length - 1][1] ? q.slice().reverse() : q) => new THREE.LatheGeometry(new THREE.SplineCurve(p.map(q => new THREE.Vector2(q[0], q[1]))).getPoints(16).map(v => new THREE.Vector2(Math.max(0, v.x), v.y)), n || 22);
const spotsOn = (list, c) => list.map(([a, r, y, s]) => [new THREE.SphereGeometry(s, 10, 6).scale(1, .45, 1).rotateX(r * 1.6).rotateY(a).translate(Math.sin(a) * r, y, Math.cos(a) * r), lin(c)]);
const NATURE = {
  /* mushrooms */
  toadstool: () => merge([[lath([[.13, .46], [.10, .28], [.13, .10], [.19, 0]]), lin('#FFF3D6')], [lath([[0, .78], [.24, .72], [.42, .56], [.47, .44], [.36, .41], [.10, .44]], 28), lin('#FF6B5B')], ...spotsOn([[.3, .22, .735, .075], [1.7, .30, .67, .062], [3.1, .24, .725, .07], [4.4, .33, .645, .058], [5.4, .12, .775, .05]], '#FFFBF0')]),
  bluebell_cap: () => merge([[lath([[.045, .92], [.04, .55], [.055, .2], [.09, 0]]), lin('#DCE9FF')], [lath([[0, 1.18], [.13, 1.12], [.21, .94], [.27, .74], [.22, .76], [.06, .90]], 24), (x, y) => lin('#5C7BE8').lerp(lin('#A9E8FF'), 1 - smooth(.74, 1.1, y))]]),
  parasol: () => merge([[lath([[.05, 1.0], [.05, .5], [.075, .1], [.12, 0]]), lin('#F7E8CF')], [new THREE.TorusGeometry(.075, .028, 8, 18).rotateX(Math.PI / 2).translate(0, .66, 0), lin('#E9CFA6')], [lath([[0, 1.20], [.10, 1.17], [.36, 1.05], [.55, .93], [.50, .90], [.08, .98]], 28), (x, y, z) => lin('#D9A066').lerp(lin('#8A5A3C'), smooth(1.08, 1.2, y) + (Math.sin(x * 40) * Math.sin(z * 40) > .55 ? .4 : 0))]]),
  puffball: () => merge([[new THREE.SphereGeometry(.24, 20, 14).scale(1, .86, 1).translate(0, .21, 0), (x, y) => lin('#FFFBF0').lerp(lin('#E6D3EE'), smooth(.30, .06, y))], [new THREE.SphereGeometry(.13, 16, 10).scale(1, .86, 1).translate(.28, .11, .06), lin('#FFF6E6')], [new THREE.SphereGeometry(.035, 8, 6).translate(0, .415, .03), lin('#D9B8E0')]]),
  morel: () => merge([[lath([[.10, .34], [.09, .16], [.13, 0]]), lin('#F7E8CF')], [blob(30, 24, (a, t) => { const p = t * Math.PI, r = Math.pow(Math.sin(p), .7) * .20 * (1 + .13 * Math.sin(a * 6 + t * 9) * Math.sin(t * 34)); return [Math.sin(a) * r, .58 - Math.cos(p) * .33, Math.cos(a) * r]; }), (x, y) => lin('#B4703E').lerp(lin('#E2B27A'), smooth(.3, .9, y))]]),
  coral_fungus: () => merge([[new THREE.SphereGeometry(.16, 14, 8).scale(1, .6, 1).translate(0, .06, 0), lin('#F58AB4')], ...Array.from({ length: 11 }, (_, i) => { const a = i * 2.4, r = .03 + (i % 4) * .035, h = .30 + (i % 3) * .10; return [new THREE.CylinderGeometry(.032, .045, h, 7).translate(0, h / 2, 0).rotateZ(-r * 3.2).rotateY(a).translate(Math.cos(a) * r, .08, -Math.sin(a) * r), (x, y) => lin('#F58AB4').lerp(lin('#FFE3A8'), smooth(.24, .5, y))]; })]),
  glowcap: () => merge([[lath([[.05, .42], [.045, .22], [.08, 0]]), lin('#CFFCEB')], [lath([[0, .66], [.15, .61], [.25, .47], [.27, .40], [.05, .42]], 22), lin('#6FF0CE')], [lath([[.035, .24], [.03, .12], [.05, 0]]).translate(.24, 0, .08), lin('#CFFCEB')], [lath([[0, .39], [.09, .36], [.15, .27], [.03, .26]], 18).translate(.24, 0, .08), lin('#6FF0CE')]]),
  /* fruit */
  apple: () => merge([[blob(20, 14, (a, t) => { const p = t * Math.PI, r = Math.pow(Math.sin(p), .85) * .20; return [Math.sin(a) * r, .18 - Math.cos(p) * .18 - .05 * Math.exp(-r * r * 200) * Math.sign(-Math.cos(p)), Math.cos(a) * r]; }), (x, y) => lin('#E83C50').lerp(lin('#FF9A5C'), smooth(.1, -.2, x) * .5)], [new THREE.CylinderGeometry(.011, .015, .12, 6).translate(0, .38, 0), lin('#7A4F3A')], leafy(.02, .41, .6, .5)]),
  pear: () => merge([[lath([[0, .50], [.07, .47], [.10, .36], [.19, .20], [.18, .06], [.08, 0], [0, .01]]), (x, y) => lin('#BFD94A').lerp(lin('#FFC96B'), smooth(.3, 0, y) * .6)], [new THREE.CylinderGeometry(.012, .016, .12, 6).rotateZ(-.2).translate(.01, .54, 0), lin('#7A4F3A')], leafy(.02, .55, .6, 2.6)]),
  lemon: () => merge([[blob(18, 14, (a, t) => { const p = t * Math.PI, r = Math.pow(Math.sin(p), .9) * .15; return [-Math.cos(p) * .23, .15 + Math.sin(a) * r, Math.cos(a) * r]; }), lin('#FFDD45')], leafy(.18, .22, .6, .3)]),
  peach: () => merge([[blob(24, 14, (a, t) => { const p = t * Math.PI, r = Math.sin(p) * .20 * (1 - .13 * Math.exp(-Math.pow(a - 6.28 * Math.round(a / 6.28), 2) * 14)); return [Math.sin(a) * r, .19 - Math.cos(p) * .185, Math.cos(a) * r]; }), (x, y) => lin('#FFB48A').lerp(lin('#FF6F7D'), smooth(-.12, .2, x))], leafy(.02, .38, .75, .4), leafy(-.02, .38, .6, 3.4)]),
  strawberry: () => merge([[blob(20, 14, (a, t) => { const r = .17 * Math.pow(t, .55) * Math.pow(1 - Math.pow(t, 7), .5); return [Math.sin(a) * r, t * .36, Math.cos(a) * r]; }), lin('#F2455F')], ...Array.from({ length: 15 }, (_, i) => { const a = i * 2.4, t = .22 + (i % 5) * .14, r = .172 * Math.pow(t, .55) * Math.pow(1 - Math.pow(t, 7), .5); return [new THREE.SphereGeometry(.013, 6, 4).translate(Math.sin(a) * r, t * .36, Math.cos(a) * r), lin('#FFE59A')]; }), ...petalRing(6, .08, .345, .032, .085, .014, '#4DB45C', -.25)]),
  cherries: () => merge([[new THREE.SphereGeometry(.10, 16, 12).translate(-.11, .10, 0), lin('#D92B4B')], [new THREE.SphereGeometry(.10, 16, 12).translate(.12, .11, .04), lin('#E83C50')], [new THREE.CylinderGeometry(.010, .010, .36, 6).rotateZ(-.32).translate(-.05, .35, 0), lin('#5CBF6A')], [new THREE.CylinderGeometry(.010, .010, .35, 6).rotateZ(.36).translate(.06, .36, .02), lin('#5CBF6A')], leafy(0, .52, .9, .2)]),
  grapes: () => merge([...Array.from({ length: 19 }, (_, i) => { const L = i < 1 ? 0 : i < 5 ? 1 : i < 11 ? 2 : 3, n = [1, 4, 6, 8][L], k = i - [0, 1, 5, 11][L], a = k / n * 6.283 + L, r = [0, .07, .12, .155][L]; return [new THREE.SphereGeometry(.078, 12, 9).translate(Math.cos(a) * r, .08 + L * .115, Math.sin(a) * r), lin(['#7B5BD6', '#8E6CE6', '#6A49C2'][i % 3])]; }), [new THREE.CylinderGeometry(.014, .018, .16, 6).translate(0, .56, 0), lin('#7A4F3A')], leafy(0, .52, 1.1, .3), leafy(0, .52, 1, 2.8)]),
  pineapple: () => merge([[blob(26, 20, (a, t) => { const p = t * Math.PI, r = Math.pow(Math.sin(p), .55) * .19 * (1 + .05 * Math.sin(a * 6 + t * 26) * Math.sin(a * 6 - t * 26)); return [Math.sin(a) * r, .27 - Math.cos(p) * .27, Math.cos(a) * r]; }), (x, y, z) => lin(Math.sin(Math.atan2(x, z) * 6 + y * 48) * Math.sin(Math.atan2(x, z) * 6 - y * 48) > .1 ? '#FFC23D' : '#D98A2B')], ...Array.from({ length: 13 }, (_, i) => { const a = i * 2.4, k = 1 - i / 13; return [new THREE.ConeGeometry(.045, .30 - k * .08, 5).scale(1, 1, .4).translate(0, .14, 0).rotateX(k * .85 + .06).rotateY(a).translate(0, .50, 0), lin(i % 2 ? '#3F9F5C' : '#5CBF6A')]; })]),
  dragonfruit: () => merge([[blob(20, 14, (a, t) => { const p = t * Math.PI, r = Math.pow(Math.sin(p), .8) * .18; return [Math.sin(a) * r, .22 - Math.cos(p) * .23, Math.cos(a) * r]; }), lin('#F0408A')], ...Array.from({ length: 15 }, (_, i) => { const a = i * 2.4, y = .07 + i * .023, r = .15 * Math.sin(clamp(y / .45, .15, .95) * Math.PI); return [new THREE.ConeGeometry(.045, .17, 5).scale(1, 1, .35).translate(0, .06, 0).rotateX(.75).rotateY(a).translate(Math.sin(a) * r, y, Math.cos(a) * r), (x, yy) => lin('#F0408A').lerp(lin('#A6DB5A'), smooth(y + .02, y + .12, yy))]; })]),
  blueberries: () => merge([0, 1, 2, 3].flatMap(i => { const p = [[0, .10, 0], [.17, .09, .06], [-.08, .09, .16], [.06, .23, .07]][i]; return [[new THREE.SphereGeometry(.10, 14, 10).translate(...p), lin(['#4A5FD0', '#5B72E0', '#3F52BD', '#6A80EA'][i])], [new THREE.TorusGeometry(.032, .013, 6, 10).rotateX(Math.PI / 2).translate(p[0], p[1] + .095, p[2]), lin('#2B3680')]]; })),
  melon: () => merge([[blob(30, 16, (a, t) => { const p = t * Math.PI, r = Math.sin(p) * .34; return [Math.sin(a) * r, .31 - Math.cos(p) * .31, Math.cos(a) * r]; }), (x, y, z) => lin(Math.cos(Math.atan2(x, z) * 9 + Math.sin(y * 16) * .5) > .1 ? '#4DAF5B' : '#256B47')], [new THREE.CylinderGeometry(.018, .025, .09, 6).translate(0, .64, 0), lin('#7A4F3A')]]),
  /* flowers */
  daisy: () => merge([stalk(.52, .016), leafy(0, .16, .9, .4), ...petalRing(10, .10, .53, .036, .082, .014, '#FFFFFF', .12), [new THREE.SphereGeometry(.052, 12, 8).scale(1, .6, 1).translate(0, .545, 0), lin('#FFC94D')]]),
  tulip: () => merge([stalk(.50, .018), [new THREE.SphereGeometry(1, 10, 7).scale(.035, .22, .075).rotateZ(-.4).translate(.09, .20, 0), lin('#5CBF6A')], [new THREE.SphereGeometry(1, 10, 7).scale(.035, .19, .07).rotateZ(.45).translate(-.08, .17, 0), lin('#4DAF5B')], ...[0, 1, 2, 3, 4, 5].map(i => [new THREE.SphereGeometry(1, 10, 8).scale(.030, .125, .072).rotateZ(-.10 - (i % 2) * .06).translate(.058, .60, 0).rotateY(i * 1.047), (x, y) => lin('#FF6F8E').lerp(lin('#FFD0A8'), smooth(.62, .74, y))])]),
  sunflower: () => merge([stalk(1.0, .030), leafy(0, .36, 1.7, .2), leafy(0, .52, 1.6, 3.2), ...petalRing(14, .20, 0, .055, .125, .018, '#FFC23D', 0).map(([g, c]) => [g.rotateX(1.15).translate(0, 1.04, .05), c]), [new THREE.SphereGeometry(.15, 18, 10).scale(1, .42, 1).rotateX(1.15).translate(0, 1.05, .07), (x, y, z) => lin(Math.sin(x * 90) * Math.sin(y * 90) > 0 ? '#7A4F3A' : '#5C3827')]]),
  lavender: () => merge([0, 1, 2].flatMap(k => { const a = k * 2.1, x = Math.cos(a) * .07, z = Math.sin(a) * .07, h = .5 + k * .07; return [[new THREE.CylinderGeometry(.009, .013, h, 5).translate(x, h / 2, z), lin('#6FB07A')], ...Array.from({ length: 12 }, (_, i) => [new THREE.SphereGeometry(.026, 7, 5).translate(x + Math.cos(i * 2.4) * .026, h - .10 + i * .021, z + Math.sin(i * 2.4) * .026), lin(i % 2 ? '#A98BEE' : '#8C6CE0')])]; })),
  poppy: () => merge([stalk(.50, .012), ...petalRing(4, .068, .55, .092, .088, .026, '#FF5A4A', .50), [new THREE.SphereGeometry(.035, 10, 7).translate(0, .545, 0), lin('#2B2140')]]),
  bluebell: () => merge([[new THREE.TorusGeometry(.22, .013, 6, 18, 2.2).rotateZ(.9).translate(.02, .42, 0), lin('#4DAF5B')], stalk(.42, .015), ...[0, 1, 2, 3].map(i => { const a = 1.0 + i * .55, x = .02 + Math.cos(a) * .22, y = .42 + Math.sin(a) * .22; return [lath([[.004, 0], [.035, -.02], [.045, -.08], [.068, -.12], [.06, -.12], [.02, -.05]], 12).translate(x, y - .01, 0), lin(i % 2 ? '#6C8BF2' : '#8AA6FF')]; })]),
  rose: () => merge([stalk(.46, .016), leafy(0, .20, .9, .3), leafy(0, .28, .8, 3.1), ...[[5, .085, .50, .078, .050, .9], [4, .055, .54, .064, .042, 1.2], [3, .030, .575, .050, .034, 1.35]].flatMap(([n, r, y, w, l, d], k) => petalRing(n, r, y, w, l, .022, ['#FF9DB5', '#FF7F9E', '#F2607F'][k], d))]),
  lotus: () => merge([[new THREE.CircleGeometry(.36, 26, .25, 5.8).rotateX(-Math.PI / 2).translate(0, .012, 0), lin('#5CBF8A')], ...petalRing(9, .13, .075, .055, .12, .020, '#FFC2DA', .38), ...petalRing(6, .07, .12, .048, .095, .020, '#FF9FC4', .80), [new THREE.SphereGeometry(.045, 10, 8).translate(0, .15, 0), lin('#FFC94D')]]),
  /* filler */
  fern: () => merge([0, 1, 2, 3, 4, 5, 6].map(k => [new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(.14, .42, 0), new THREE.Vector3(.50, .28, 0)), 8, .013, 5).rotateY(k * .898), lin('#3F9F6C')]).concat(Array.from({ length: 7 }, (_, k) => k).flatMap(k => Array.from({ length: 6 }, (_, i) => { const t = (i + 1) / 6; return [new THREE.SphereGeometry(1, 7, 5).scale(.055 * (1.15 - t * .7), .012, .15 * (1.15 - t * .8)).translate(.07 + t * .42, .06 + Math.sin(t * 2.1) * .27, 0).rotateY(k * .898), lin(k % 2 ? '#3F9F6C' : '#5CBF7A')]; })))),
  stone: () => merge([[blob(16, 10, (a, t) => { const p = t * Math.PI, r = Math.sin(p) * .30 * (1 + .08 * Math.sin(a * 3 + 1)); return [Math.sin(a) * r * 1.15, Math.max(0, .15 - Math.cos(p) * .20), Math.cos(a) * r]; }), (x, y) => lin('#B9B4CC').lerp(lin('#8FCB7A'), smooth(.26, .33, y))]]),
  log: () => merge([[new THREE.CylinderGeometry(.21, .23, 1.5, 18).rotateZ(Math.PI / 2).translate(0, .21, 0), (x, y) => lin('#9A6A4B').lerp(lin('#7DBE6A'), smooth(.36, .42, y))], ...[-1, 1].flatMap(s => [[new THREE.CylinderGeometry(.19, .19, .02, 18).rotateZ(Math.PI / 2).translate(s * .755, .21, 0), lin('#EBC596')], [new THREE.TorusGeometry(.10, .010, 5, 18).rotateY(Math.PI / 2).translate(s * .768, .21, 0), lin('#C99A66')]])]),
  reed: () => merge([0, 1, 2].flatMap(k => { const x = (k - 1) * .09, h = .8 + (k % 2) * .22; return [[new THREE.CylinderGeometry(.012, .016, h, 5).translate(x, h / 2, k * .04), lin('#7DBE6A')], [new THREE.CylinderGeometry(.036, .036, .20, 9).translate(x, h + .02, k * .04), lin('#8A5A3C')]]; }))
};
const natureCache = {}, natureMat = () => natureCache.mat || (natureCache.mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .74 }));
function createNature(kind) { const g = natureCache[kind] || (natureCache[kind] = NATURE[kind]()), m = new THREE.Mesh(g, natureMat()); m.castShadow = m.receiveShadow = true; m.name = kind; return m; }


/* Trees. createTree('pine') gives one. A palette of three greens is optional. */
const leafBall = (r, x, y, z, sy) => new THREE.SphereGeometry(r, 13, 9).scale(1, sy || .87, 1).translate(x, y, z);
const shade3 = (p, a, b) => { const [d, l, h] = p.map(q => lin(q)); return (x, y) => { const t = clamp((y - a) / (b - a) - x * .06, 0, 1); return d.clone().lerp(l, smooth(0, .55, t)).lerp(h, smooth(.5, 1.05, t)); }; };
const bark = (h, r0, r1, c, bend) => [new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, -.05, 0], [(bend || 0) * .4, h * .4, 0], [(bend || 0), h, 0]].map(p => new THREE.Vector3(...p))), 7, r0, 8), (x, y) => lin(c).multiplyScalar(.75 + .3 * smooth(0, h, y))];
const flare = (r, c) => [new THREE.CylinderGeometry(r * .8, r * 1.7, .4, 10).translate(0, .18, 0), lin(c).multiplyScalar(.75)];
const TREES = {
  oak: p => { const f = shade3(p || ['#2F8F55', '#62BE5E', '#B4E070'], 1.6, 4.1); return [flare(.26, '#8A5A44'), bark(2.0, .22, .2, '#8A5A44'), ...[[1.15, 0, 2.75, 0], [.85, -.95, 2.3, .15], [.88, .92, 2.45, -.1], [.8, .2, 3.55, 0], [.68, -.1, 2.1, .7], [.6, -.75, 3.2, -.2]].map(b => [leafBall(...b), f])]; },
  pine: p => { const f = shade3(p || ['#1F6B52', '#358F63', '#7CC48A'], .8, 4.8); return [bark(1.2, .17, .15, '#7A4F3A'), ...[[1.25, 1.5, 1.35], [1.02, 1.35, 2.25], [.78, 1.2, 3.1], [.50, 1.05, 3.9]].map(([w, h, y]) => [blob(18, 7, (a, t) => { const k = w * t * (1 + .05 * Math.sin(a * 7)); return [Math.sin(a) * k, y + h * (.55 - t) + (t > .95 ? -.06 : 0), Math.cos(a) * k]; }), f])]; },
  poplar: p => { const f = shade3(p || ['#4A8F3F', '#83BF4F', '#D5E878'], .9, 5.6); return [flare(.18, '#9A6A4B'), bark(1.4, .15, .14, '#9A6A4B'), [blob(16, 14, (a, t) => { const q = Math.pow(Math.sin(Math.PI * Math.pow(t, .8)), .7) * .72 * (1 + .07 * Math.sin(a * 5 + t * 14)); return [Math.sin(a) * q, .85 + t * 4.7, Math.cos(a) * q]; }), f]]; },
  birch: p => { const f = shade3(p || ['#7FB84A', '#B4DB62', '#F0F29A'], 2.0, 4.6); return [[new THREE.CylinderGeometry(.10, .17, 3.4, 10, 9).translate(0, 1.6, 0), (x, y) => Math.sin(y * 9.5 + x * 9) > .72 ? lin('#5A5560') : lin('#FBF6EC')], ...[[.72, 0, 3.7, 0], [.55, -.68, 3.1, .1], [.52, .66, 3.25, 0], [.46, .15, 4.3, .1], [.42, -.2, 2.6, .45]].map(b => [leafBall(...b), f])]; },
  blossom: () => { const f = shade3(['#E8709C', '#FFA9C6', '#FFE3EC'], 1.6, 3.9); return [flare(.2, '#7A4A48'), bark(1.8, .17, .15, '#7A4A48', .28), ...[[.95, .28, 2.5, 0], [.72, -.65, 2.35, .15], [.75, 1.12, 2.25, -.05], [.66, .45, 3.2, .05], [.5, -.05, 2.0, .6]].map(b => [leafBall(...b), f])]; },
  maple: () => { const f = shade3(['#D9502E', '#F58A3A', '#FFD062'], 1.6, 4.3); return [flare(.24, '#7A4F3A'), bark(1.9, .2, .18, '#7A4F3A'), ...[[1.1, 0, 2.8, 0], [.8, -.9, 2.35, .1], [.82, .88, 2.5, 0], [.85, 0, 3.6, 0]].map(b => [leafBall(...b), f])]; },
  willow: p => { const f = shade3(p || ['#5A9F4A', '#93C957', '#DDEB8C'], .6, 3.7); return [flare(.26, '#8A6A4B'), bark(2.2, .22, .2, '#8A6A4B', -.18), [blob(22, 12, (a, t) => { const q = 1.75 * Math.sin(Math.min(1, t * 1.35) * 1.571) * (1 + .06 * Math.sin(a * 9)), y = 3.65 - 1.0 * Math.pow(Math.min(1, t * 1.35), 2) - Math.max(0, t - .74) * 6.2 * (.75 + .25 * Math.sin(a * 9 + 1)); return [Math.sin(a) * q - .18, y, Math.cos(a) * q]; }), f]]; },
  apple: () => TREES.oak(['#2F8A4A', '#58B455', '#A9DB68']).concat([[-.75, 2.1, 1.0], [.45, 1.95, 1.05], [1.15, 2.3, .75], [0, 2.9, 1.1], [-1.35, 2.6, .55], [.75, 3.25, .8], [-.3, 1.9, -1.0], [.9, 2.5, -.85], [-1.0, 2.9, -.8]].map(q => [new THREE.SphereGeometry(.15, 10, 8).translate(...q), lin('#E83C50')])),
  lemon: () => TREES.blossom().map(([g, c], i) => i < 2 ? [g, c] : [g, shade3(['#3F9A55', '#74C45E', '#CDE97A'], 1.6, 3.9)]).concat([[-.5, 2.0, .8], [.6, 1.9, .85], [1.3, 2.1, .6], [.2, 2.7, .95], [-.9, 2.6, .5], [.8, 3.1, .55]].map(q => [new THREE.SphereGeometry(.12, 10, 8).scale(1.3, 1, 1).translate(...q), lin('#FFDD45')])),
  bush: p => { const f = shade3(p || ['#2F8F55', '#5CBF6A', '#B4E070'], -.1, 1.0); return [[leafBall(.62, 0, .42, 0), f], [leafBall(.46, -.55, .30, .1), f], [leafBall(.5, .52, .33, 0), f]]; }
};
/* a lighter copy of a shape: points that sit close together become one */
const thin = (g, cell) => { const P = g.attributes.position, C = g.attributes.color, ix = g.index, N = ix ? ix.count : P.count, map = {}, p = [], c = [], k = [], out = [], id = i => { const key = [P.getX(i), P.getY(i), P.getZ(i)].map(v => Math.round(v / cell)).join() + '|' + [C.getX(i), C.getY(i), C.getZ(i)].map(v => Math.round(v * 3)).join(); let q = map[key]; if (q === undefined) { q = map[key] = k.length; k.push(0); p.push(0, 0, 0); c.push(0, 0, 0); } return q; }; const own = []; for (let i = 0; i < P.count; i++) { const q = own[i] = id(i); k[q]++; p[q * 3] += P.getX(i); p[q * 3 + 1] += P.getY(i); p[q * 3 + 2] += P.getZ(i); c[q * 3] += C.getX(i); c[q * 3 + 1] += C.getY(i); c[q * 3 + 2] += C.getZ(i); } for (let i = 0; i < N; i += 3) { const [a, b, d] = [0, 1, 2].map(j => own[ix ? ix.getX(i + j) : i + j]); if (a !== b && b !== d && a !== d) out.push(a, b, d); } const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(p.map((v, i) => v / k[Math.floor(i / 3)]), 3)); o.setAttribute('color', new THREE.Float32BufferAttribute(c.map((v, i) => v / k[Math.floor(i / 3)]), 3)); o.setIndex(out); o.computeVertexNormals(); return o; };
const thinCache = {}, lightPlant = k => thinCache[k] || (thinCache[k] = thin(natureCache[k] || (natureCache[k] = NATURE[k]()), .055));
const treeGeoOf = (k, p) => treeGeo(k, p); const treeCache = {}, treeGeo = (k, p) => treeCache[k + (p || '')] || (treeCache[k + (p || '')] = merge(TREES[k](p)));
function createTree(k) { const m = new THREE.Mesh(treeGeo(k), natureMat()); m.castShadow = m.receiveShadow = true; return m; }

const PLACES = {
  meadow:  { sky: ['#3E93E6', '#8CCBF7', '#F2F6E4'], sun: '#FFF3D6', ridge: [['#8FB6DE', '#F4FAFF'], ['#6FA3C9', '#FFFFFF'], ['#6BB38F', '#A5DB8A']], ground: ['#54B263', '#9ADB6B'], fog: '#DCEEF2', drift: '#FFFFFF', plants: { daisy: 46, poppy: 34, lavender: 26, tulip: 22, sunflower: 9, stone: 12 }, trees: ['#2F8F63', '#5CBF6A', '#C2E66E'], n: 9 },
  hollow:  { sky: ['#2B2F6B', '#6C63B8', '#F0A8C0'], sun: '#FFD9C2', ridge: [['#7A6FBE', '#E7D3FF'], ['#584F9E', '#B9A6EE'], ['#3D5F86', '#5FA095']], ground: ['#3F7F78', '#7CC49A'], fog: '#C9A6D6', drift: '#BFFFE6', plants: { toadstool: 15, bluebell_cap: 22, parasol: 12, puffball: 14, morel: 12, coral_fungus: 12, glowcap: 30, fern: 34, bluebell: 24, stone: 10, log: 3 }, trees: ['#2B5F72', '#3F9A8C', '#8FE0B8'], n: 11, glow: true },
  orchard: { sky: ['#4B86CF', '#F6BE9A', '#FFE7B0'], sun: '#FFDCA8', ridge: [['#B79AC9', '#FFE9D9'], ['#C98FA4', '#FFD9BE'], ['#B9A85C', '#E8CE6E']], ground: ['#8FAE4A', '#DDD368'], fog: '#FBDDB8', drift: '#FF9D5C', plants: { apple: 14, pear: 9, peach: 9, lemon: 7, strawberry: 20, cherries: 7, grapes: 6, pineapple: 5, dragonfruit: 5, blueberries: 12, melon: 6, rose: 20, sunflower: 14, poppy: 20 }, trees: ['#C9622E', '#F2994A', '#FFD66B'], n: 13, fruit: true }
};
function createBackdrop(scene, name, opt) {
  opt = opt || {}; const FL = opt.level || (opt.flat ? 37 : 4), clear = opt.clear || (() => false), few = opt.few || .55;
  const Q = PLACES[name] || PLACES.meadow, root = new THREE.Group(), T = { value: 0 }, R = opt.seed ? seeded(opt.seed) : seeded({ meadow: 11, hollow: 29, orchard: 47 }[name] || 5), rr = (a, b) => a + R() * (b - a); scene.add(root); scene.fog = new THREE.Fog(new THREE.Color(Q.fog), 16, 78);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(110, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color(Q.sky[0]) }, b: { value: new THREE.Color(Q.sky[1]) }, c: { value: new THREE.Color(Q.sky[2]) }, s: { value: new THREE.Color(Q.sun) }, uT: T }, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform vec3 a,b,c,s;uniform float uT;float h(vec2 p){p=fract(p*vec2(.3183,.3678)+.1);p+=dot(p,p+19.19);return fract(p.x*p.y*95.43);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.52+n(p*2.1+3.)*.27+n(p*4.3+9.)*.14+n(p*8.6)*.07;}
      void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.20,y));k=mix(k,a,smoothstep(.12,.70,y));float g=max(dot(v,normalize(vec3(-.42,.36,-.8))),0.);k=mix(k,s,.55*pow(g,18.)+.20*pow(g,4.));
      vec2 p=vec2(atan(v.x,-v.z)*3.0+uT*.012,y*7.5-.6);float m=fb(p*vec2(.75,1.5)),e=smoothstep(.02,.10,y)*(1.-smoothstep(.34,.60,y)),cl=smoothstep(.50,.62,m)*e,lit=smoothstep(.0,.10,m-fb(p*vec2(.75,1.5)+vec2(.10,.24)));k=mix(k,mix(mix(b,c,.55),vec3(1.),.35+.65*lit),cl*.92);gl_FragColor=vec4(k,1.);}` })); sky.renderOrder = -5; root.add(sky);
  /* three ranges of mountains, each paler with distance, with sunlit faces and snow */
  Q.ridge.forEach(([dark, tip], k) => { const n = 200, rad = (opt.flat ? [80, 66, 55] : [66, 48, 34])[k], hgt = (opt.flat ? [24, 15, 7] : [20, 12, 5.2])[k], pos = [], col = [], idx = [], A = lin(dark), S = lin(tip), F = lin(Q.fog), c = new THREE.Color(); const H = a => { const p = a * [2.1, 2.7, 3.3][k] + k * 5.1; let v = 0, w = 1, f = 1; for (let i = 0; i < 5; i++) { v += w * (1 - Math.abs(Math.sin(p * f + i * 1.7))); w *= .46; f *= 2.13; } return Math.pow(v / 1.84, 1.45) * hgt * (.62 + .38 * Math.cos(a * 1.1)) + 1; };
    const L = 7; for (let i = 0; i <= n; i++) { const a = (i / n - .5) * 4.2, h = H(a), sl = (H(a + .012) - H(a - .012)) / .024; for (let j = 0; j <= L; j++) { const t = j / L, r = rad + (1 - t) * hgt * .55 * -1, y = h * t; pos.push(Math.sin(a) * r, y - 1.2, -Math.cos(a) * r); const li = clamp(.5 - sl * .035 + Math.sin(a * 70 + t * 9) * .06, 0, 1), sn = k < 2 ? smooth(.60, .72, t + Math.sin(a * 55) * .06 + (h / hgt - .55) * .5) : smooth(.5, 1, t) * .6; c.copy(A).multiplyScalar(lerp(.74, 1.14, smooth(.35, .65, li))).lerp(S, sn * lerp(.72, 1, li)).lerp(F, lerp(.72, .10, Math.pow(t, .7)) * [1, .8, .55][k]); col.push(c.r, c.g, c.b); if (i < n && j < L) { const q = i * (L + 1) + j; idx.push(q, q + L + 1, q + 1, q + 1, q + L + 1, q + L + 2); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.renderOrder = -4 + k; root.add(m); });
  const high = (x, z) => { const r = Math.hypot(x, z + 1); return smooth(FL, FL + (opt.flat ? 13 : 22), r) * (1.5 * Math.sin(x * .17 + 1) * Math.cos(z * .13) + 1.0 + .5 * Math.sin(x * .31 - z * .2)) - smooth(2, 10, z) * .4 * (opt.flat ? 0 : 1); };
  { const nu = 72, nv = 34, pos = [0, high(0, 0), 0], col = [], idx = [], A = lin(Q.ground[0]), Bc = lin(Q.ground[1]), c = new THREE.Color(), tint = (x, z) => { c.copy(A).lerp(Bc, clamp(.5 + .5 * Math.sin(x * .42 + 2) * Math.cos(z * .38) + .25 * Math.sin(x * 1.3 + z), 0, 1)); col.push(c.r, c.g, c.b); }; tint(0, 0); for (let j = 1; j <= nv; j++) { const r = 46 * Math.pow(j / nv, 1.8); for (let i = 0; i < nu; i++) { const a = i / nu * 6.2832, x = Math.cos(a) * r, z = Math.sin(a) * r; pos.push(x, high(x, z), z); tint(x, z); } } const at = (i, j) => 1 + (j - 1) * nu + i % nu; for (let i = 0; i < nu; i++) { idx.push(0, at(i + 1, 1), at(i, 1)); for (let j = 1; j < nv; j++) idx.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.receiveShadow = true; root.add(m); }
  /* wind: one gust front rolls across everything that can bend */
  const blow = (m, k) => { m.onBeforeCompile = s => { s.uniforms.uT = T; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', `#include <begin_vertex>\n{ vec2 at = instanceMatrix[3].xz; float g = 0.35 + 0.65 * smoothstep(-0.2, 1.0, sin(at.x * 0.34 + at.y * 0.12 - uT * 1.5)); float b = max(0.0, position.y); b *= b * ${k.toFixed(3)}; transformed.x += b * (g * 0.9 + 0.22 * sin(uT * 3.1 + at.x * 2.0 + at.y)); transformed.z += b * 0.25 * sin(uT * 2.2 + at.y * 1.7); transformed.y -= b * g * 0.22; }`); }; m.customProgramCacheKey = () => 'blow' + k; return m; };
  const O = new THREE.Object3D(), scatter = (g, mat, n, near, far, s0, s1, tint, big) => { const m = new THREE.InstancedMesh(g, mat, n), c = new THREE.Color(); for (let i = 0; i < n; i++) { let x, z, r; do { x = rr(-far, far); z = rr(-far, opt.flat ? opt.flat * .8 : 4.5); r = Math.hypot(x, z); } while (r < near || r > far || clear(x, z) || !opt.flat && (big && z > -3.2 && Math.abs(x) < 2.9 + Math.max(0, z) * .25)); O.position.set(x, high(x, z) - .01, z); O.rotation.set(0, R() * 6.3, 0); O.scale.setScalar(rr(s0, s1)); O.updateMatrix(); m.setMatrixAt(i, O.matrix); if (tint) m.setColorAt(i, tint(x, z, c)); } m.frustumCulled = false; m.receiveShadow = true; root.add(m); return m; };
  const blade = (() => { const p = [], n = [], c = [], ix = []; for (let b = 0; b < 6; b++) { const a = b * 1.047 + .3, w = .040, h = .26 + (b % 3) * .10, ca = Math.cos(a), sa = Math.sin(a), l = .10 + (b % 2) * .07, q = p.length / 3; [[0, 1], [.5, .85], [1, 0]].forEach(([t, k]) => { const o = .04 + l * t * t; for (const s of (k ? [-1, 1] : [0])) { p.push(ca * o - sa * w * k * s, h * t, sa * o + ca * w * k * s); n.push(ca * .2, .96, sa * .2); const v = lerp(.72, 1.22, t); c.push(v, v, v * .96); } }); for (const [i, j, k] of [[0, 1, 2], [1, 3, 2], [2, 3, 4]]) ix.push(q + i, q + j, q + k, q + i, q + k, q + j); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); return g; })();
  const WN = 30, gb = opt.flat ? Array.from({ length: 2600 }, () => [R() * WN, R() * WN, R() * 6.3, rr(.8, 1.5), 1e9, 1e9]) : null;
  /* a carpet of grass that is always around you, however big the place is */
  const follow = (cx, cz) => { if (!gb) return; let hit = false; grass.count = gb.length; for (let i = 0; i < grass.count; i++) { const b = gb[i], x = b[0] + WN * Math.round((cx - b[0]) / WN), z = b[1] + WN * Math.round((cz - b[1]) / WN); if (x === b[4] && z === b[5]) continue; b[4] = x; b[5] = z; hit = true; O.position.set(x, high(x, z) - .01, z); O.rotation.set(0, b[2], 0); O.scale.setScalar(clear(x, z, 0) ? .0001 : b[3]); O.updateMatrix(); grass.setMatrixAt(i, O.matrix); } if (hit) grass.instanceMatrix.needsUpdate = true; };
  const GA = lin(Q.ground[0]), GB = lin(Q.ground[1]); const grass = scatter(blade, blow(new THREE.MeshLambertMaterial({ vertexColors: true }), 1.5), 3600, opt.flat ? 0 : 1.5, opt.flat ? opt.flat + 7 : 17, .8, 1.5, (x, z, c) => c.copy(GA).lerp(GB, clamp(.5 + .5 * Math.sin(x * .42 + 2) * Math.cos(z * .38) + rr(-.1, .3), 0, 1)));
  const soft = blow(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .75 }), .55), firm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .72 }), FIRM = ['stone', 'log', 'apple', 'pear', 'peach', 'lemon', 'strawberry', 'cherries', 'grapes', 'pineapple', 'dragonfruit', 'blueberries', 'melon', 'puffball', 'toadstool', 'morel', 'coral_fungus'];
  const glowM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, emissive: lin('#4FE0BC'), emissiveIntensity: .55 }); for (const k in Q.plants) { const big = { toadstool: [.9, 2.0], parasol: [.9, 1.5], bluebell_cap: [.8, 1.4], log: [1, 1.3], stone: [.7, 1.8] }[k] || [.9, 1.45]; const m = scatter(opt.flat ? lightPlant(k) : natureCache[k] || (natureCache[k] = NATURE[k]()), k === 'glowcap' ? glowM : FIRM.includes(k) ? firm : soft, Math.ceil(Q.plants[k] * few), k === 'log' ? 3.6 : 2.1, opt.flat ? opt.flat + 3 : FIRM.includes(k) ? 10 : 12, big[0], big[1], null, true); m.castShadow = true; m.userData.near = 21; }
  /* trees that lean with the wind */
  const pal = name === 'hollow' ? Q.trees : null, kinds = opt.kinds || { meadow: ['oak', 'birch', 'pine', 'blossom', 'poplar', 'bush'], hollow: ['pine', 'willow', 'oak', 'birch', 'bush'], orchard: ['apple', 'maple', 'lemon', 'poplar', 'maple', 'bush'] }[name], trunks = [], byKind = {};
  /* no two trees closer than a few steps, and never two of a kind side by side */
  const plantTree = (tries, near, far, gap, s0, s1) => { for (let q = 0; q < tries; q++) { const a = R() * 6.283, r = Math.sqrt(lerp(near * near, far * far, R())), x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > (opt.flat ? opt.flat * .5 : -3.2) || Math.abs(x) < (opt.flat ? 0 : 3.6 - z * .06) || clear(x, z, 2.2) || trunks.some(t => Math.hypot(t.x - x, t.z - z) < gap)) continue; const close = trunks.filter(t => Math.hypot(t.x - x, t.z - z) < gap * 2.2).map(t => t.k), pool = kinds.filter(k => !close.includes(k)), k = (pool.length ? pool : kinds)[Math.floor(R() * (pool.length || kinds.length))], t = { x, z, k, s: rr(s0, s1) * (k === 'bush' ? 1.1 : 1) }; trunks.push(t); (byKind[k] = byKind[k] || []).push(t); return; } };
  if (opt.flat) { for (let i = 0; i < (opt.trees || 20); i++) plantTree(40, 6, opt.flat, 7.5, 1.15, 1.75); for (let i = 0; i < 30; i++) plantTree(30, opt.flat, 45, 6.5, 1.4, 2.3); } else { for (let i = 0; i < 9; i++) plantTree(60, 6.5, 17, 5.2, .95, 1.45); for (let i = 0; i < 16; i++) plantTree(40, 17, 40, 6.5, 1.3, 2.1); }
  const veil = { value: 1e4 }, leafMat = blow(new THREE.MeshLambertMaterial({ vertexColors: true }), .006), wind = leafMat.onBeforeCompile; leafMat.onBeforeCompile = s => { wind(s); s.uniforms.uMe = veil; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uMe; varying float vGo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGo = smoothstep(0.7, 2.6, instanceMatrix[3].z - uMe);'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGo;').replace('void main() {', 'void main() {\n  if (vGo > fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))) + 0.001) discard;'); }; leafMat.customProgramCacheKey = () => 'leaf'; for (const k in byKind) { const m = new THREE.InstancedMesh(treeGeo(k, pal), leafMat, byKind[k].length); byKind[k].forEach((t, i) => { O.position.set(t.x, high(t.x, t.z) - .06, t.z); O.rotation.set(0, R() * 6.283, 0); O.scale.set(t.s, t.s * rr(.92, 1.12), t.s); O.updateMatrix(); m.setMatrixAt(i, O.matrix); }); m.frustumCulled = false; m.castShadow = !!opt.flat; root.add(m); }
  /* drifting petals or spores, and the wind itself as a few white brush strokes */
  const N = 60, bits = new THREE.InstancedMesh(new THREE.SphereGeometry(.035, 6, 4).scale(1.4, .3, .9), new THREE.MeshBasicMaterial({ color: Q.drift, transparent: true, opacity: .9 }), N), bit = Array.from({ length: N }, () => [rr(-9, 9), rr(.2, 4.5), rr(-9, 3), rr(.6, 1.5), R() * 6]); bits.frustumCulled = false; root.add(bits);
  const strokes = Array.from({ length: 5 }, (_, i) => { const pts = []; for (let k = 0; k <= 40; k++) { const t = k / 40, loop = smooth(.55, .92, t) * (i % 2 ? 1 : 0), a = loop * 6.0; pts.push(new THREE.Vector3((t - loop * .30) * 6 - 3 + Math.sin(a) * .45, Math.sin(t * 4 + i) * .22 + (1 - Math.cos(a)) * .45, 0)); } const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 70, .014, 4), m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { p: { value: -1 } }, vertexShader: 'varying float u;void main(){u=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float u;uniform float p;void main(){float a=smoothstep(p-.42,p-.05,u)*(1.-smoothstep(p-.03,p,u));if(a<.01)discard;gl_FragColor=vec4(1.,1.,1.,a*.75);}' })); m.userData = { w: rr(0, 6), y: rr(1.4, 4), z: rr(-7, -2), x: rr(-4, 4) }; m.position.set(m.userData.x, m.userData.y, m.userData.z); root.add(m); return m; });
  return { root, trunks, veil, high, follow, sun: Q.sun, light: { side: -.6 }, setGrass(k) { grass.count = Math.round(3600 * k); }, remove() { scene.remove(root); scene.fog = null; root.traverse(o => { if (o.isInstancedMesh && o.geometry === blade) o.geometry.dispose(); }); },
    update(dt) { if (calmQuery.matches) dt *= .15; T.value += dt; const t = T.value; bit.forEach((b, i) => { b[0] += dt * b[3] * 1.2; if (b[0] > 9) b[0] = -9; O.position.set(b[0], b[1] + Math.sin(t * b[3] + b[4]) * .35, b[2]); O.rotation.set(t * b[3], b[4], t * .8 * b[3]); O.scale.setScalar(1); O.updateMatrix(); bits.setMatrixAt(i, O.matrix); }); bits.instanceMatrix.needsUpdate = true; for (const s of strokes) { const u = s.userData; u.w -= dt; s.material.uniforms.p.value = u.w > 0 ? -1 : -u.w * .8; if (u.w < -1.9) { u.w = 1.5 + Math.random() * 4; s.position.set(rand(-4, 4), rand(1.4, 4), rand(-7, -2)); } } } };
}

/* ==========================================================================
   createEar(send): turns loudness into events. Only a loudness number is read;
   no sound is stored or sent anywhere.
   ========================================================================== */
function createEar(send) {
  let floor = .008, loud = 0, silent = 0, talking = false, state = 'rest', hold = 0, stream = null, ac = null, an = null, buf = null, level = 0;
  const say = s => { if (s !== state) { state = s; send(s); } };
  return {
    get level() { return level; }, get on() { return !!stream; }, get state() { return state; },
    invite() { silent = 0; say('quiet'); },
    /* v is loudness 0..1; call once a frame */
    feed(v, dt) {
      if (!talking) floor = lerp(floor, clamp(v, .002, .03), 1 - Math.exp(-dt * (v < floor ? 4 : .25)));
      talking = v > Math.max(.014, floor * 2.4);
      const strong = v > Math.max(.05, floor * 4.5);
      level = lerp(level, clamp((v - floor) * 5, 0, 1), 1 - Math.exp(-dt * 18));
      loud = clamp(loud + (strong ? dt : -dt * .8), 0, 1.2); silent = talking ? 0 : silent + dt; hold -= dt;
      if (loud > .28) { hold = 1.7; say('voice:loud'); }
      else if (talking && hold < 0 && state !== 'voice:loud') say(state === 'quiet' ? 'quiet' : 'voice:start');
      else if (state === 'voice:loud' && hold < 0) say('rest');
      else if (state === 'voice:start' && silent > 6) say('rest');
      else if (state === 'rest' && silent > 2.6 && silent < 9) say('quiet');
      else if (state === 'quiet' && silent > 11) say('rest');
      return level;
    },
    async start() {
      if (stream) return true;
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false } });
      ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') await ac.resume();
      an = ac.createAnalyser(); an.fftSize = 1024; ac.createMediaStreamSource(stream).connect(an); buf = new Uint8Array(an.fftSize); return true;
    },
    stop() { if (stream) stream.getTracks().forEach(t => t.stop()); if (ac) ac.close(); stream = ac = an = null; level = 0; say('rest'); },
    read() { if (!an) return 0; an.getByteTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; s += v * v; } return Math.sqrt(s / buf.length); }
  };
}

window.BuddyWorld = { ACTS, NATURE, TREES, createTree, treeGeo, thin, lightPlant, createNature, createBackdrop, createFX, tools: { merge, blob, starShape, lin, key, smooth }, PALETTES, CHARACTERS, MOODS, REACTIONS, createCharacter, setMood, createWorld, createEar };
window.createCharacter = createCharacter; window.setMood = setMood; window.createWorld = createWorld;
})();

