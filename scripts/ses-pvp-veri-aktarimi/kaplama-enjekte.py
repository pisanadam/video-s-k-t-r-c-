import base64,json,sys,os
T=sys.argv[1]; src=sys.argv[2]; out=sys.argv[3]
M={'shield_base_nopattern':'entity/shield/shield_base_nopattern','grass_block_side':'block/grass_block_side','grass_block_top':'block/grass_block_top','dirt':'block/dirt','cobblestone':'block/cobblestone','oak_log':'block/oak_log','oak_log_top':'block/oak_log_top','oak_leaves':'block/oak_leaves',
'diamond_sword':'item/diamond_sword','mace':'item/mace','wind_charge':'item/wind_charge','iron_sword':'item/iron_sword','golden_apple':'item/golden_apple','ender_pearl':'item/ender_pearl','cooked_beef':'item/cooked_beef','water_bucket':'item/water_bucket','totem_of_undying':'item/totem_of_undying',
'hotbar':'gui/sprites/hud/hotbar','hotbar_selection':'gui/sprites/hud/hotbar_selection','hotbar_offhand_left':'gui/sprites/hud/hotbar_offhand_left','crosshair':'gui/sprites/hud/crosshair','food_full':'gui/sprites/hud/food_full',
'heart_container':'gui/sprites/hud/heart/container','heart_full':'gui/sprites/hud/heart/full','heart_half':'gui/sprites/hud/heart/half','steve':'entity/player/wide/steve','kai':'entity/player/wide/kai'}
D={}
for k,p in M.items():
    fp=os.path.join(T,p+'.png')
    if os.path.exists(fp): D[k]='data:image/png;base64,'+base64.b64encode(open(fp,'rb').read()).decode()
    else: print('yok',p)
h=open(src).read(); h=h.replace('<script type="module">','<script>window.MCTEX='+json.dumps(D)+';</script>\n<script type="module">',1); open(out,'w').write(h); print(len(D))
