/* AFTR concept collection: target material and size specifications.
   Garment and accessory dimensions are in centimetres. */
(function(){
  'use strict';
  const apparel = ['XS','S','M','L','XL'];
  const waist = ['W28','W30','W32','W34','W36'];
  const tops = ['Chest (flat)','Length','Shoulder','Sleeve'];
  const tanks = ['Chest (flat)','Length','Waist (flat)','Hem (flat)'];
  const trousers = ['Waist (flat)','Hip (flat)','Inseam','Hem (flat)'];
  const bags = ['Width','Height','Depth','Handle drop'];
  const spec = (composition, columns, sizes, values, guide) => ({
    composition, columns, rows: values.map((row, index) => [sizes[index], ...row]), guide
  });
  const top = (composition, values) => spec(composition,tops,apparel,values,'top');
  const tank = (composition, values) => spec(composition,tanks,apparel,values,'tank');
  const bottom = (composition, values) => spec(composition,trousers,waist,values,'bottom');
  const accessory = (composition, columns, values, guide) => spec(composition,columns,['One size'],[values],guide);
  const shoe = (composition, insoleLengths) => spec(
    composition,['EU','Foot length','Insole length'],
    ['US 7','US 8','US 9','US 10','US 11','US 12'],
    [25,25.7,26.4,27,27.7,28.4].map((length,index) => [40+index,length,insoleLengths[index]]),'shoe'
  );
  window.AFTRProductSpecs = {
    crew: top([
      ['Body','85% cotton, 15% recycled polyester'],
      ['Rib trim','95% cotton, 5% elastane']
    ], [[57,65,54,55],[60,67,56,56],[63,69,58,57],[66,71,60,58],[69,73,62,59]]),
    'denim-1': bottom([
      ['Main fabric','100% cotton denim'],['Pocket lining','100% cotton']
    ], [[36,53,78,27],[38.5,55.5,79,28],[41,58,80,29],[43.5,60.5,81,30],[46,63,82,31]]),
    r01: shoe([
      ['Upper','Polyester mesh and cow suede'],['Lining','Polyester textile'],
      ['Sole','EVA midsole, rubber outsole']
    ], [25.9,26.6,27.3,27.9,28.6,29.3]),
    tee: top([
      ['Body','100% cotton jersey'],['Neck rib','96% cotton, 4% elastane']
    ], [[55,64,52,22],[58,66,54,23],[61,68,56,24],[64,70,58,25],[67,72,60,26]]),
    'silk-02': bottom([
      ['Main fabric','100% silk satin'],['Pocket lining','100% viscose']
    ], [[36,55,77,29],[38.5,57.5,78,30],[41,60,79,31],[43.5,62.5,80,32],[46,65,81,33]]),
    c02: shoe([
      ['Upper','Cotton canvas and cow suede'],['Lining','Cotton textile'],['Sole','Rubber']
    ], [25.8,26.5,27.2,27.8,28.5,29.2]),
    'sage-cap': accessory([
      ['Body','100% cotton twill'],['Sweatband','100% cotton'],['Fastening','Metal adjuster']
    ], ['Head circumference','Brim length','Crown height'], ['54–60',7,11],'head'),
    'rib-tank': tank([
      ['Main fabric','95% cotton, 5% elastane']
    ], [[34,44,29,33],[36,45,31,35],[38,46,33,37],[40,47,35,39],[42,48,37,41]]),
    'wrap-midi-skirt': spec([
      ['Main fabric','70% cotton, 28% lyocell, 2% elastane']
    ], ['Waist (flat)','Hip (flat)','Length','Hem (flat)'],waist,
    [[35.5,49,74,55],[38,51.5,75,57.5],[40.5,54,76,60],[43,56.5,77,62.5],[45.5,59,78,65]],'skirt'),
    'slate-runner': shoe([
      ['Upper','Polyester mesh and cow suede'],['Lining','Polyester textile'],
      ['Sole','EVA midsole, rubber outsole']
    ], [25.9,26.6,27.3,27.9,28.6,29.3]),
    'oxblood-bag': accessory([
      ['Exterior','Cowhide leather'],['Lining','100% cotton'],['Hardware','Metal alloy']
    ], bags,[28,17,7,23],'bag'),
    'midnight-merino': top([
      ['Body and rib trim','100% extra-fine merino wool']
    ], [[49,63,42,59],[52,65,44,60],[55,67,46,61],[58,69,48,62],[61,71,50,63]]),
    'pleated-wool-trousers': bottom([
      ['Main fabric','70% wool, 28% polyester, 2% elastane'],['Pocket lining','100% cotton']
    ], [[36,51,78,22],[38.5,53.5,79,23],[41,56,80,24],[43.5,58.5,81,25],[46,61,82,26]]),
    'black-lace-up-boots': shoe([
      ['Upper','Full-grain cowhide leather'],['Lining','Leather and textile'],['Sole','Rubber']
    ], [26,26.7,27.4,28,28.7,29.4]),
    'slate-wool-jacket': top([
      ['Shell','80% wool, 20% polyester'],['Lining','100% viscose']
    ], [[45,54,37,58],[47,55,38.5,59],[49,56,40,60],[52,57,41.5,61],[55,58,43,62]]),
    'dove-wool-trousers': bottom([
      ['Main fabric','60% wool, 38% polyester, 2% elastane'],['Pocket lining','100% viscose']
    ], [[36,50,75,23],[38.5,52.5,76,24],[41,55,77,25],[43.5,57.5,78,26],[46,60,79,27]]),
    'espresso-loafers': shoe([
      ['Upper','Smooth cowhide leather'],['Lining','Leather'],['Sole','Rubber']
    ], [25.7,26.4,27.1,27.7,28.4,29.1]),
    'midnight-handle-bag': accessory([
      ['Exterior','Cowhide leather'],['Lining','100% cotton'],['Hardware','Metal alloy']
    ], bags,[28,23,12,15],'bag'),
    'brushed-silver-cuff': accessory([
      ['Body','Brushed stainless steel']
    ], ['Inner width','Opening','Band width','Wrist circumference'],[6.1,2.8,1.8,'15–18'],'wrist'),
    'fog-cotton-tee': top([
      ['Body','100% cotton jersey'],['Neck rib','96% cotton, 4% elastane']
    ], [[54,65,51,23],[57,67,53,24],[60,69,55,25],[63,71,57,26],[66,73,59,27]]),
    'raisin-silk-trousers': bottom([
      ['Main fabric','100% silk satin'],['Pocket lining','100% viscose']
    ], [[36,54,78,28],[38.5,56.5,79,29],[41,59,80,30],[43.5,61.5,81,31],[46,64,82,32]]),
    'oat-canvas-sneakers': shoe([
      ['Upper','100% cotton canvas'],['Lining','100% cotton'],['Sole','Gum rubber']
    ], [25.8,26.5,27.2,27.8,28.5,29.2]),
    'espresso-briefcase': accessory([
      ['Exterior','Cowhide leather'],['Lining','100% polyester'],['Hardware','Metal alloy']
    ], bags,[38,29,8,9],'bag'),
    'cutout-tank': tank([
      ['Main fabric','93% cotton, 7% elastane']
    ], [[33,43,28,32],[35,44,30,34],[37,45,32,36],[39,46,34,38],[41,47,36,40]]),
    'graphite-blazer': top([
      ['Shell','75% wool, 25% polyester'],['Lining','100% viscose']
    ], [[51,70,44,59],[54,72,46,60],[57,74,48,61],[60,76,50,62],[63,78,52,63]]),
    'wash-jeans': bottom([
      ['Main fabric','100% cotton denim'],['Pocket lining','100% cotton']
    ], [[36,52,76,28],[38.5,54.5,77,29],[41,57,78,30],[43.5,59.5,79,31],[46,62,80,32]]),
    'clear-shield': accessory([
      ['Lens','Polycarbonate'],['Temples','Stainless steel'],['Nose pads','Silicone']
    ], ['Frame width','Lens height','Temple length','Bridge'],[14.6,5.1,14,1.6],'eyewear'),
    'clear-tote': accessory([
      ['Body and handles','Translucent TPU'],['Interior insert','100% polyester']
    ], bags,[30,35,11,20],'bag'),
    'bucket-hat': accessory([
      ['Body','100% nylon ripstop'],['Sweatband','100% cotton']
    ], ['Head circumference','Brim length','Crown height'],['56–59',6.5,9],'head')
  };
})();
