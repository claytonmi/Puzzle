// PROTOTYPE - NOT FOR PRODUCTION
// Question: O ritmo limpar a região, avançar, reabastecer, próxima região é divertido por 10+ minutos no Android?
// Date: 2026-12-14
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// Side view. World units: x to the right, y up, the ground and the sea at y = 0. The player plane
// is about 10 units long.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Player flight (arcade: point the stick where you want to fly) ----
  player_speed: { value: 30, min: 10, max: 60, step: 1 },        // cruise speed, units/s
  player_speed_min: { value: 18, min: 5, max: 40, step: 1 },     // slowest after a long climb
  player_speed_max: { value: 58, min: 30, max: 100, step: 1 },   // fastest at the bottom of a dive
  player_boost: { value: 8, min: 0, max: 25, step: 1 },          // extra cruise with the stick pushed along the nose
  dive_gain: { value: 22, min: 0, max: 60, step: 1 },            // speed gained per second diving straight down (lost climbing)
  speed_return: { value: 0.6, min: 0, max: 3, step: 0.1 },       // how fast speed settles back to cruise, 1/s
  player_turn_rate: { value: 2.9, min: 1, max: 6, step: 0.1 },   // rad/s: how fast the nose follows the stick
  stick_deadzone: { value: 0.22, min: 0, max: 0.6, step: 0.02 },
  stick_radius: { value: 90, min: 40, max: 140, step: 5 },       // joystick throw on screen, logical px
  stick_fine: { value: 0.3, min: 0.05, max: 1, step: 0.05 },     // turn speed with the stick barely pushed (share of full): a short push aims finely, a full push turns hard
  stick_smooth: { value: 14, min: 2, max: 40, step: 1 },         // how fast the steering follows the thumb (1/s): lower filters out a shaky thumb
  aim_assist: { value: 0.14, min: 0, max: 0.5, step: 0.01 },     // rad either side of the nose: the twin guns bend their stream onto an enemy inside it (0 = off)
  aim_assist_range: { value: 120, min: 20, max: 250, step: 5 },  // units: how far the gun assist and the gunsight look
  sight_dist: { value: 34, min: 10, max: 80, step: 1 },          // units ahead of the nose the gunsight is drawn
  roll_time: { value: 0.55, min: 0.2, max: 1.2, step: 0.05 },    // dodge roll, s (untouchable during it)
  roll_cooldown: { value: 1.0, min: 0, max: 3, step: 0.1 },
  flick_time: { value: 0.28, min: 0.1, max: 0.6, step: 0.02 },   // a stick touch shorter than this, pushed to flick_min, is a roll
  flick_min: { value: 0.7, min: 0.3, max: 1, step: 0.05 },
  ground_damage: { value: 30, min: 0, max: 100, step: 5 },       // hull lost hitting the ground or the sea (off the runway)
  max_altitude_ft: { value: 10000, min: 4000, max: 20000, step: 500 }, // the plane's ceiling, in feet: it beeps and levels there
  ft_per_unit: { value: 100, min: 40, max: 200, step: 5 },        // feet per world unit
  attack_all_ft: { value: 6000, min: 1000, max: 20000, step: 250 }, // above this only fixed guns (flak) reach you from the ground
  alt_beep_every: { value: 0.6, min: 0.2, max: 3, step: 0.1 },    // seconds between beeps at the ceiling

  // ---- Player weapons (infinite) ----
  gun_interval: { value: 0.085, min: 0.03, max: 0.3, step: 0.005 },
  bullet_speed: { value: 95, min: 40, max: 200, step: 5 },
  bullet_life: { value: 2.2, min: 0.2, max: 4, step: 0.05 },        // seconds; a bullet also stops at the screen's edge
  bullet_damage: { value: 1, min: 0.5, max: 5, step: 0.5 },          // per bullet on planes
  bullet_ground_damage: { value: 0.15, min: 0, max: 1, step: 0.05 }, // per bullet on flak, tanks, ships (a bomb does 1)
  bomb_cooldown: { value: 0.5, min: 0.1, max: 2, step: 0.05 },
  bomb_gravity: { value: 16, min: 5, max: 100, step: 1 },            // units/s² pulling the bomb down its arc
  bomb_carry: { value: 1, min: 0, max: 1.5, step: 0.05 },            // share of the plane's velocity the bomb keeps
  bomb_launch: { value: 28, min: 0, max: 80, step: 1 },              // extra speed along the nose at release: a rocket-bomb's push
  bomb_damage: { value: 1, min: 1, max: 5, step: 1 },
  // Weapon levels: unlocked at the hangar, chosen there by the player (never forced), up to the max.
  weapon_level_max: { value: 6, min: 1, max: 6, step: 1 },       // the highest weapon level (Nv): each hangar adds one
  hangar_every: { value: 3, min: 1, max: 6, step: 1 },           // every Nth base is a hangar: land there, it unlocks the next gun, bomb and plane and opens the menu
  land_height: { value: 6, min: 3, max: 15, step: 0.5 },         // touchdown height over the hangar's runway
  land_auto_range: { value: 80, min: 20, max: 200, step: 5 },    // this close to the hangar, the gear comes down and the plane lands by itself
  land_auto_turn: { value: 2.2, min: 0.5, max: 6, step: 0.1 },   // rad/s: how fast the autopilot points the nose at the runway
  // The guided missile (bomb level 6): it flies at its target and turns to follow it.
  missile_speed: { value: 75, min: 30, max: 160, step: 5 },
  missile_turn: { value: 2.6, min: 0.5, max: 8, step: 0.1 },     // rad/s
  missile_life: { value: 4, min: 1, max: 8, step: 0.25 },        // seconds before it bursts on its own
  missile_range: { value: 170, min: 40, max: 300, step: 5 },     // how far it can lock on
  missile_cone: { value: 1.1, min: 0.2, max: 3.1, step: 0.05 },  // rad either side of the nose it can lock on
  missile_air_damage: { value: 6, min: 1, max: 20, step: 0.5 },  // on a plane it hits
  gun_dmg_step: { value: 0.5, min: 0, max: 2, step: 0.05 },      // +share of bullet damage per level, on planes
  gun_ground_step: { value: 0.7, min: 0, max: 3, step: 0.05 },   // +share of bullet damage per level, on ground targets
  bullet_speed_step: { value: 10, min: 0, max: 40, step: 1 },    // +bullet speed per level
  bomb_launch_step: { value: 12, min: 0, max: 40, step: 1 },     // +rocket push per level: the arc reaches farther
  bomb_radius_step: { value: 2, min: 0, max: 6, step: 0.5 },     // +blast radius per level
  bomb_damage_step: { value: 0.5, min: 0, max: 2, step: 0.25 },  // +bomb damage per level
  // The five weapons. Level (Nv, one more per hangar) raises damage as above; each weapon's own
  // strength and weakness is below. Unlock: the weapon level (hangar) at which it opens.
  twin_armor: { value: 0.4, min: 0, max: 1.5, step: 0.05 },      // Metralhadora dupla: share of its damage that gets through tanks' and ships' armour
  cannon_interval: { value: 0.3, min: 0.08, max: 1, step: 0.01 },// Canhão pesado: seconds between shells (slow)
  cannon_air: { value: 3, min: 0.5, max: 10, step: 0.25 },       // damage of one shell on a plane
  cannon_ground: { value: 1, min: 0.1, max: 4, step: 0.05 },     // damage of one shell on the ground (tank, flak 1, ship 3)
  cannon_unlock: { value: 2, min: 1, max: 6, step: 1 },
  frag_radius: { value: 17, min: 4, max: 40, step: 0.5 },        // Bomba de fragmentação: a wide blast, drawn at the aim
  frag_damage: { value: 1, min: 0.25, max: 5, step: 0.25 },
  ap_radius: { value: 4, min: 1, max: 20, step: 0.5 },           // Bomba perfurante: a small blast...
  ap_damage: { value: 3, min: 1, max: 10, step: 0.25 },          // ...that kills a ship at once
  ap_cooldown: { value: 1.4, min: 0.2, max: 5, step: 0.05 },     // seconds between bombs (longer)
  ap_unlock: { value: 3, min: 1, max: 6, step: 1 },
  missile_lock: { value: 0.7, min: 0, max: 3, step: 0.05 },      // Míssil: seconds the target must stay in the sight before it locks
  missile_cooldown: { value: 4, min: 0.5, max: 12, step: 0.25 }, // seconds between missiles (long)
  missile_unlock: { value: 4, min: 1, max: 6, step: 1 },
  // Planes in the hangar (multipliers on the light fighter, Falcão). Trovão: heavy fighter. Martelo: dive bomber.
  heavy_hull: { value: 1.5, min: 0.5, max: 3, step: 0.05 },
  heavy_speed: { value: 0.9, min: 0.5, max: 1.5, step: 0.05 },
  heavy_turn: { value: 0.85, min: 0.5, max: 1.5, step: 0.05 },
  heavy_gun: { value: 1.4, min: 0.5, max: 3, step: 0.05 },       // gun damage, on planes and ground
  heavy_bomb: { value: 1, min: 0.5, max: 3, step: 0.05 },        // bomb blast radius and damage
  heavy_bomb_cd: { value: 1, min: 0.3, max: 2, step: 0.05 },     // bomb reload time
  dive_hull: { value: 1.2, min: 0.5, max: 3, step: 0.05 },
  dive_speed: { value: 0.85, min: 0.5, max: 1.5, step: 0.05 },
  dive_turn: { value: 0.9, min: 0.5, max: 1.5, step: 0.05 },
  dive_gun: { value: 0.8, min: 0.5, max: 3, step: 0.05 },
  dive_bomb: { value: 1.5, min: 0.5, max: 3, step: 0.05 },
  dive_bomb_cd: { value: 0.6, min: 0.3, max: 2, step: 0.05 },

  // ---- Lives, hull, fuel ----
  lives: { value: 5, min: 1, max: 9, step: 1 },
  hull_max: { value: 100, min: 20, max: 300, step: 10 },
  fuel_max: { value: 100, min: 30, max: 300, step: 5 },          // seconds of flight at drain 1
  fuel_drain: { value: 1, min: 0, max: 3, step: 0.1 },
  fuel_low: { value: 0.25, min: 0.05, max: 0.5, step: 0.05 },
  refuel_rate: { value: 70, min: 10, max: 300, step: 5 },        // fuel and hull per second flying low over the runway
  refuel_height: { value: 16, min: 4, max: 40, step: 1 },        // fly lower than this over the runway to refuel
  invuln_time: { value: 2.5, min: 0.5, max: 5, step: 0.1 },
  respawn_delay: { value: 1.6, min: 0.5, max: 4, step: 0.1 },

  // ---- The endless stage ----
  terrain_height: { value: 34, min: 0, max: 45, step: 1 },        // tallest hills on land, world units (100 ft each)
  terrain_coast: { value: 35, min: 5, max: 80, step: 1 },         // units over which hills flatten into a beach
  terrain_flat_base: { value: 70, min: 30, max: 120, step: 5 },   // half-width of the flat ground around each runway
  terrain_steep: { value: 1.1, min: 0.3, max: 3, step: 0.1 },     // a tank turns back on a slope steeper than this
  kills_start: { value: 3, min: 1, max: 10, step: 1 },          // kills to clear the first region
  kills_step: { value: 1, min: 0, max: 3, step: 1 },             // more kills needed each region after
  kills_max: { value: 10, min: 1, max: 20, step: 1 },            // never more than this: from here on every region asks this many
  region_width: { value: 330, min: 150, max: 800, step: 10 },
  base_gap: { value: 70, min: 30, max: 200, step: 5 },           // region end to the runway centre
  region_gap: { value: 170, min: 60, max: 500, step: 10 },       // runway to the next region
  spawn_interval: { value: 1.4, min: 0.2, max: 5, step: 0.1 },
  enemies_start: { value: 4, min: 1, max: 10, step: 1 },
  enemies_per_tier: { value: 0.7, min: 0, max: 3, step: 0.1 },
  enemies_max: { value: 9, min: 2, max: 20, step: 1 },
  fighter_from_region: { value: 4, min: 1, max: 20, step: 1 },     // first region (1 = the start) where enemy fighters hunt you
  fighter_share_step: { value: 0.15, min: 0, max: 1, step: 0.05 },
  fighter_share_max: { value: 0.45, min: 0, max: 1, step: 0.05 },
  tier_fire_bonus: { value: 0.13, min: 0, max: 0.5, step: 0.01 },
  tier_speed_bonus: { value: 0.8, min: 0, max: 3, step: 0.1 },

  // ---- Look ----
  render_dpr_max: { value: 1.5, min: 0.5, max: 3, step: 0.25 },     // real pixels per screen point, at most: more is sharper and slower
  fps_floor: { value: 52, min: 20, max: 110, step: 1 },              // below this frame rate for a second, the game lowers its resolution a step
  show_fps: { value: 1, min: 0, max: 1, step: 1 },                   // 1: the fps, resolution and graphics chip show in a corner (for testing on a phone)
  contrail_ft: { value: 6000, min: 1000, max: 10000, step: 500 },   // above this height your engine leaves a white contrail
  smoke_hull: { value: 0.45, min: 0, max: 1, step: 0.05 },          // below this share of the hull your plane trails smoke
  bank_look: { value: 0.7, min: 0, max: 1.4, step: 0.05 },          // in a hard turn the plane banks up to this (radians), showing the top of its wings
  bank_gain: { value: 0.35, min: 0, max: 1.5, step: 0.05 },         // how much bank per radian/s of turning

  // ---- Enemy: fighter ----
  air_gap: { value: 3, min: 0, max: 15, step: 0.5 },               // enemy planes keep at least this far apart: they never touch
  fighter_hp: { value: 4, min: 1, max: 20, step: 1 },
  fighter_speed: { value: 27, min: 8, max: 60, step: 1 },
  fighter_turn: { value: 1.4, min: 0.3, max: 5, step: 0.1 },
  fighter_fire_cd: { value: 1.9, min: 0.3, max: 6, step: 0.1 },
  fighter_burst: { value: 1, min: 1, max: 8, step: 1 },          // shots per trigger pull: one, so it can be dodged
  fighter_range: { value: 60, min: 15, max: 150, step: 1 },
  fighter_shot_speed: { value: 60, min: 15, max: 150, step: 1 },
  fighter_damage: { value: 8, min: 1, max: 50, step: 1 },

  // ---- Enemy: bomber ----
  bomber_cone: { value: 0.4, min: 0.1, max: 1.2, step: 0.05 },   // rad: the bomber's nose gun fires only this far off its heading
  bomber_hp: { value: 14, min: 2, max: 60, step: 1 },
  bomber_speed: { value: 12, min: 3, max: 40, step: 1 },
  bomber_fire_cd: { value: 1.4, min: 0.3, max: 6, step: 0.1 },
  bomber_range: { value: 55, min: 15, max: 140, step: 1 },
  bomber_shot_speed: { value: 50, min: 15, max: 150, step: 1 },
  bomber_damage: { value: 7, min: 1, max: 50, step: 1 },
  bomber_escape_penalty: { value: 200, min: 0, max: 2000, step: 50 },

  // ---- Enemy: flak ----
  flak_hp: { value: 1, min: 1, max: 10, step: 1 },
  flak_fire_cd: { value: 3.2, min: 0.5, max: 8, step: 0.1 },
  flak_warn: { value: 0.9, min: 0.2, max: 2, step: 0.05 },       // shell flight time; the ring shows where it bursts
  flak_radius: { value: 7, min: 2, max: 16, step: 0.5 },
  flak_range: { value: 150, min: 30, max: 250, step: 5 },
  flak_damage: { value: 18, min: 1, max: 80, step: 1 },

  // ---- Enemy: tank ----
  tank_hp: { value: 1, min: 1, max: 10, step: 1 },
  tank_speed: { value: 3, min: 0, max: 15, step: 0.5 },
  tank_fire_cd: { value: 3.4, min: 0.5, max: 8, step: 0.1 },
  tank_range: { value: 90, min: 20, max: 200, step: 5 },
  tank_shot_speed: { value: 45, min: 10, max: 120, step: 1 },
  tank_damage: { value: 14, min: 1, max: 60, step: 1 },

  // ---- Enemy: ship ----
  ship_hp: { value: 3, min: 1, max: 15, step: 1 },
  ship_speed: { value: 3, min: 0, max: 12, step: 0.5 },
  ship_fire_cd: { value: 2.3, min: 0.5, max: 8, step: 0.1 },
  ship_range: { value: 100, min: 20, max: 220, step: 5 },
  ship_shot_speed: { value: 42, min: 10, max: 120, step: 1 },
  ship_turret_rate: { value: 0.9, min: 0.1, max: 4, step: 0.05 }, // rad/s the ship's gun turns while it lines up a shot
  ship_aim_tol: { value: 0.06, min: 0.01, max: 0.4, step: 0.01 },  // rad: it fires only once the barrel points this close to its aim
  ship_damage: { value: 10, min: 1, max: 60, step: 1 },

  enemy_shot_life: { value: 2.6, min: 0.5, max: 6, step: 0.1 },

  // ---- Score ----
  score_fighter: { value: 100, min: 0, max: 2000, step: 10 },
  score_bomber: { value: 250, min: 0, max: 2000, step: 10 },
  score_flak: { value: 150, min: 0, max: 2000, step: 10 },
  score_tank: { value: 150, min: 0, max: 2000, step: 10 },
  score_ship: { value: 300, min: 0, max: 2000, step: 10 },
  score_refuel: { value: 100, min: 0, max: 2000, step: 10 },

  // ---- Camera and look ----
  cam_view_height: { value: 100, min: 60, max: 200, step: 2 },   // world units from the bottom to the top of the screen (zoom)
  cam_ground_band: { value: 22, min: 4, max: 40, step: 1 },      // units of ground shown below y = 0 when flying low
  cam_plane_frac: { value: 0.55, min: 0.3, max: 0.8, step: 0.01 }, // the camera keeps the plane this far up the screen when it climbs
  cam_rise_rate: { value: 3, min: 0.5, max: 10, step: 0.5 },      // how fast the camera follows the plane up and down
  cam_lead: { value: 0.16, min: 0, max: 0.4, step: 0.01 },       // how far ahead of the nose the camera looks, share of the screen
  trail_dots: { value: 40, min: 0, max: 60, step: 1 },           // dots in the bomb's arc preview

  // ---- RESGATE: the helicopter mode (heli.js). Units: 1 = about 1.4 m; the screen shows 100 units top to bottom ----
  h_speed: { value: 32, min: 10, max: 70, step: 1 },             // top speed, units/s, with the stick pushed all the way
  h_accel: { value: 55, min: 10, max: 200, step: 5 },            // how fast it reaches the speed the stick asks (inertia)
  h_turn: { value: 4.5, min: 1, max: 12, step: 0.25 },           // rad/s the nose turns toward where it flies
  h_armor: { value: 100, min: 20, max: 400, step: 10 },
  h_fuel: { value: 100, min: 30, max: 300, step: 5 },
  h_fuel_drain: { value: 0.5, min: 0, max: 3, step: 0.05 },      // per second in the air
  h_lives: { value: 3, min: 1, max: 9, step: 1 },                // helicopters per mission
  h_cargo: { value: 6, min: 1, max: 16, step: 1 },               // hostages on board at once
  h_hover_speed: { value: 10, min: 2, max: 30, step: 1 },        // slower than this counts as hovering: winch up, unload, refuel
  h_winch_range: { value: 12, min: 4, max: 30, step: 1 },        // hostages within this run under the helicopter and climb the rope
  h_winch_time: { value: 0.45, min: 0.1, max: 2, step: 0.05 },   // seconds per hostage up the rope or off at the helipad
  h_pad_rate: { value: 40, min: 5, max: 200, step: 5 },          // fuel and armour a second, hovering over the helipad
  h_gun_interval: { value: 0.09, min: 0.03, max: 0.4, step: 0.01 },
  h_bullet_speed: { value: 140, min: 40, max: 300, step: 5 },
  h_bullet_life: { value: 0.55, min: 0.2, max: 1.5, step: 0.05 },  // seconds: the gun's reach is speed x life
  h_gun_damage: { value: 1, min: 0.25, max: 5, step: 0.25 },
  h_gun_assist: { value: 0.55, min: 0, max: 1.2, step: 0.05 },   // rad either side of the nose: the gun turns onto a target inside it
  h_missile_cd: { value: 1.1, min: 0.2, max: 5, step: 0.05 },    // seconds between missiles (infinite)
  h_missile_speed: { value: 75, min: 20, max: 200, step: 5 },
  h_missile_turn: { value: 4, min: 0.5, max: 12, step: 0.25 },
  h_missile_damage: { value: 8, min: 1, max: 30, step: 0.5 },
  h_missile_radius: { value: 8, min: 1, max: 25, step: 0.5 },    // blast radius
  h_missile_range: { value: 110, min: 30, max: 250, step: 5 },   // how far it picks a target
  h_missile_cone: { value: 0.8, min: 0.1, max: 3.1, step: 0.05 },// rad either side of the nose it picks a target
  h_invuln: { value: 2.5, min: 0, max: 6, step: 0.25 },          // seconds untouchable after a new helicopter
  h_respawn: { value: 2, min: 0.5, max: 5, step: 0.25 },
  h_map_harder: { value: 0.2, min: 0, max: 1, step: 0.05 },      // each later map's enemies fire this much faster
  h_shot_speed: { value: 55, min: 15, max: 150, step: 5 },       // enemy bullets: one at a time, never a spread
  h_aa_hp: { value: 6, min: 1, max: 40, step: 1 },
  h_aa_range: { value: 75, min: 20, max: 200, step: 5 },
  h_aa_cd: { value: 1.6, min: 0.3, max: 6, step: 0.1 },
  h_aa_damage: { value: 6, min: 1, max: 40, step: 1 },
  h_sam_hp: { value: 8, min: 1, max: 40, step: 1 },
  h_sam_range: { value: 95, min: 20, max: 250, step: 5 },
  h_sam_cd: { value: 4.5, min: 1, max: 12, step: 0.25 },
  h_sam_damage: { value: 22, min: 1, max: 80, step: 1 },
  h_sam_speed: { value: 44, min: 10, max: 120, step: 1 },        // a little faster than you: turn hard to make it miss, or shoot it
  h_sam_turn: { value: 1.5, min: 0.2, max: 6, step: 0.1 },
  h_tank_hp: { value: 10, min: 1, max: 60, step: 1 },
  h_tank_range: { value: 65, min: 20, max: 200, step: 5 },
  h_tank_cd: { value: 2.6, min: 0.5, max: 8, step: 0.1 },
  h_tank_damage: { value: 10, min: 1, max: 50, step: 1 },
  h_tank_speed: { value: 6, min: 0, max: 30, step: 0.5 },
  h_jeep_hp: { value: 4, min: 1, max: 30, step: 1 },
  h_jeep_range: { value: 55, min: 20, max: 200, step: 5 },
  h_jeep_cd: { value: 1.4, min: 0.3, max: 6, step: 0.1 },
  h_jeep_damage: { value: 4, min: 1, max: 30, step: 1 },
  h_jeep_speed: { value: 14, min: 0, max: 50, step: 1 },
  h_soldier_hp: { value: 1, min: 1, max: 10, step: 1 },
  h_soldier_range: { value: 45, min: 10, max: 150, step: 5 },
  h_soldier_cd: { value: 2.2, min: 0.3, max: 8, step: 0.1 },
  h_soldier_damage: { value: 2, min: 1, max: 20, step: 1 },
  h_radar_hp: { value: 15, min: 1, max: 80, step: 1 },
  h_depot_hp: { value: 12, min: 1, max: 80, step: 1 },
  h_camp_hp: { value: 6, min: 1, max: 40, step: 1 },             // the prison hut: knock it down to free the hostages
  h_fuel_drum: { value: 35, min: 5, max: 100, step: 5 },         // fuel from a drum picked up on the map
  h_repair_kit: { value: 35, min: 5, max: 100, step: 5 },        // armour from a repair crate
  h_score_hostage: { value: 250, min: 0, max: 2000, step: 10 },
  h_score_kill: { value: 100, min: 0, max: 2000, step: 10 },
};
