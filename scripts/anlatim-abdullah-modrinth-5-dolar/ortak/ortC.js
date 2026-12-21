  if (!ozel) { dir.position.copy(cam).add(V3(1.5, 4, 0)); dir.target.position.copy(look); }
  if (IN(FART, FART + .7)) shk = Math.max(shk, .13);
