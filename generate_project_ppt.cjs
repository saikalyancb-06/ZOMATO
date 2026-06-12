const pptxgen = require('pptxgenjs');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const bundle = path.join(root, 'Zomato_Model_Frontend_Bundle', 'Zomato_Model_Frontend_Bundle');
const figures = path.join(bundle, 'figures');
const out = path.join(root, 'Zomato_ETA_Project_Presentation.pptx');

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'Zomato ETA Project';
pptx.subject = 'Delivery ETA model, simulation, and regional analysis';
pptx.title = 'Zomato ETA Prediction and 3D Route Simulation';
pptx.company = 'Student Project';
pptx.lang = 'en-US';
pptx.theme = {
  headFontFace: 'Aptos Display',
  bodyFontFace: 'Aptos',
  lang: 'en-US'
};
pptx.defineLayout({ name: 'WIDE', width: 13.333, height: 7.5 });
pptx.layout = 'WIDE';

const C = {
  red: 'E23744',
  redDark: 'B91F2C',
  navy: '111827',
  ink: '1F2937',
  gray: '667085',
  pale: 'F7F9FB',
  line: 'D8DEE6',
  green: '13A36F',
  blue: '137ADF',
  orange: 'F47C45',
  yellow: 'F4B740',
  white: 'FFFFFF'
};

function addBg(slide, title, subtitle) {
  slide.background = { color: C.pale };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.16, fill: { color: C.red }, line: { color: C.red } });
  slide.addText(title, { x: 0.55, y: 0.35, w: 8.8, h: 0.45, fontFace: 'Aptos Display', fontSize: 25, bold: true, color: C.navy, margin: 0 });
  if (subtitle) {
    slide.addText(subtitle, { x: 0.58, y: 0.84, w: 10.8, h: 0.28, fontSize: 9.5, color: C.gray, margin: 0 });
  }
}

function bullet(slide, items, x, y, w, h, size = 15) {
  slide.addText(items.map((text) => ({ text, options: { bullet: { type: 'ul' } } })), {
    x, y, w, h, fontSize: size, color: C.ink, breakLine: false, fit: 'shrink', valign: 'top',
    paraSpaceAfterPt: 9
  });
}

function metricCard(slide, label, value, x, y, w, color = C.red) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h: 0.9,
    rectRadius: 0.06,
    fill: { color: C.white },
    line: { color: C.line, transparency: 5 }
  });
  slide.addText(value, { x: x + 0.12, y: y + 0.12, w: w - 0.24, h: 0.28, fontSize: 18, bold: true, color, margin: 0 });
  slide.addText(label, { x: x + 0.12, y: y + 0.5, w: w - 0.24, h: 0.22, fontSize: 8.5, color: C.gray, margin: 0 });
}

function stage(slide, label, x, y, w, h, color = C.white) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    rectRadius: 0.08,
    fill: { color },
    line: { color: C.line }
  });
  slide.addText(label, {
    x: x + 0.13, y: y + 0.12, w: w - 0.26, h: h - 0.18,
    fontSize: 10.5, bold: true, color: C.ink, margin: 0.02, fit: 'shrink',
    valign: 'mid', align: 'center'
  });
}

function arrow(slide, x1, y1, x2, y2, color = C.red) {
  slide.addShape(pptx.ShapeType.line, {
    x: x1, y: y1, w: x2 - x1, h: y2 - y1,
    line: { color, width: 1.5, beginArrowType: 'none', endArrowType: 'triangle' }
  });
}

function imageIfExists(slide, img, x, y, w, h) {
  if (fs.existsSync(img)) {
    slide.addImage({ path: img, x, y, w, h });
  } else {
    stage(slide, 'Chart file not found', x, y, w, h, 'FFF2F2');
  }
}

// Slide 1
{
  const slide = pptx.addSlide();
  slide.background = { color: C.navy };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 7.5, fill: { color: C.navy }, line: { color: C.navy } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.22, h: 7.5, fill: { color: C.red }, line: { color: C.red } });
  slide.addText('Zomato ETA Prediction', { x: 0.85, y: 1.05, w: 8.3, h: 0.7, fontFace: 'Aptos Display', fontSize: 37, bold: true, color: C.white, margin: 0 });
  slide.addText('3D route simulation, model blending, and North vs South regional analysis', { x: 0.88, y: 1.88, w: 8.8, h: 0.45, fontSize: 17, color: 'D8DEE6', margin: 0 });
  metricCard(slide, 'Best validation MAE', '3.081 min', 0.9, 3.0, 2.25, C.red);
  metricCard(slide, 'Within 5 minutes', '81.77%', 3.35, 3.0, 2.25, C.green);
  metricCard(slide, 'Within 10 minutes', '98.63%', 5.8, 3.0, 2.25, C.blue);
  slide.addShape(pptx.ShapeType.roundRect, { x: 9.1, y: 1.05, w: 3.35, h: 4.95, rectRadius: 0.08, fill: { color: '192235' }, line: { color: '2A354B' } });
  slide.addText('Live demo features', { x: 9.38, y: 1.35, w: 2.8, h: 0.3, fontSize: 16, bold: true, color: C.white, margin: 0 });
  bullet(slide, ['Pick start and end on map', 'Snap points to roads', 'Road-following vehicle animation', 'Change ETA parameters', 'Regional difference map'], 9.45, 1.9, 2.65, 2.9, 12);
}

// Slide 2
{
  const slide = pptx.addSlide();
  addBg(slide, 'Problem Statement', 'Predict delivery ETA and explain how operating conditions affect the prediction.');
  bullet(slide, [
    'Goal: estimate delivery time in minutes for Zomato-style orders.',
    'Challenge: ETA depends on geography, rider, distance, traffic, weather, vehicle, prep wait, and order context.',
    'Judging requirement: show regional effect between North and South India.',
    'Frontend requirement: make the result interactive through a clean 3D route simulation.'
  ], 0.8, 1.55, 6.0, 3.4, 17);
  stage(slide, 'Raw order data', 7.35, 1.55, 1.55, 0.65, 'FFFFFF');
  stage(slide, 'ETA model', 9.35, 1.55, 1.55, 0.65, 'FFFFFF');
  stage(slide, 'Interactive map', 11.35, 1.55, 1.55, 0.65, 'FFFFFF');
  arrow(slide, 8.9, 1.88, 9.35, 1.88);
  arrow(slide, 10.9, 1.88, 11.35, 1.88);
  stage(slide, 'User changes parameters and immediately sees ETA change', 7.35, 2.85, 5.55, 0.8, 'FFF4F4');
  stage(slide, 'North vs South difference table and city bubble map', 7.35, 4.05, 5.55, 0.8, 'EEF6FF');
}

// Slide 3
{
  const slide = pptx.addSlide();
  addBg(slide, 'Dataset and Inputs', 'The model uses structured delivery-order data with numeric and categorical columns.');
  const left = ['Rider age and rating', 'Restaurant and delivery coordinates', 'Order date, order time, pickup time', 'Weather and traffic labels', 'Vehicle condition and vehicle type', 'Order type and festival flag', 'City and multiple deliveries', 'Target: Time taken in minutes'];
  bullet(slide, left, 0.75, 1.35, 5.7, 4.7, 15);
  stage(slide, 'Numeric features\nAge, rating, distance, prep time, vehicle condition', 7.0, 1.35, 2.65, 1.15, 'FFFFFF');
  stage(slide, 'Categorical features\nCity, weather, traffic, vehicle, order type, festival', 10.0, 1.35, 2.65, 1.15, 'FFFFFF');
  stage(slide, 'Geospatial features\nDistance, bearing, route direction, regional group', 7.0, 3.0, 2.65, 1.15, 'FFFFFF');
  stage(slide, 'Operational features\nPrep wait, peak hour, multi delivery, friction score', 10.0, 3.0, 2.65, 1.15, 'FFFFFF');
  slide.addText('Why tabular models fit well', { x: 7.1, y: 4.85, w: 4.5, h: 0.35, fontSize: 17, bold: true, color: C.navy, margin: 0 });
  bullet(slide, ['The data is structured, mixed-type, and nonlinear.', 'Tree models are strong for this style of prediction.'], 7.1, 5.3, 5.3, 1.0, 14);
}

// Slide 4
{
  const slide = pptx.addSlide();
  addBg(slide, 'Feature Engineering Pipeline', 'Raw columns are converted into model-ready signals.');
  stage(slide, 'Raw order\nrecord', 0.6, 2.2, 1.35, 0.9);
  stage(slide, 'Clean nulls\nand parse types', 2.35, 2.2, 1.65, 0.9);
  stage(slide, 'Geo features\nDistance + bearing', 4.45, 2.2, 1.75, 0.9);
  stage(slide, 'Time features\nPrep + peak hour', 6.65, 2.2, 1.75, 0.9);
  stage(slide, 'Categorical\ninteractions', 8.85, 2.2, 1.75, 0.9);
  stage(slide, 'Model-ready\nfeature frame', 11.05, 2.2, 1.75, 0.9);
  arrow(slide, 1.95, 2.65, 2.35, 2.65);
  arrow(slide, 4.0, 2.65, 4.45, 2.65);
  arrow(slide, 6.2, 2.65, 6.65, 2.65);
  arrow(slide, 8.4, 2.65, 8.85, 2.65);
  arrow(slide, 10.6, 2.65, 11.05, 2.65);
  bullet(slide, [
    'Distance is computed from restaurant and delivery coordinates.',
    'Prep time comes from order time to pickup time.',
    'Traffic, weather, festival, and vehicle condition become friction signals.',
    'City code is extracted from rider ID and mapped to North/South region.',
    'Interaction features capture combinations such as traffic-weather and vehicle-traffic.'
  ], 1.0, 4.05, 11.2, 1.55, 14);
}

// Slide 5
{
  const slide = pptx.addSlide();
  addBg(slide, 'Model Architecture', 'A blended ensemble improves stability over any single model.');
  stage(slide, 'Feature frame', 0.65, 2.75, 1.45, 0.8);
  stage(slide, 'CatBoost path\nNative categorical handling', 2.75, 1.55, 2.35, 0.95, 'FFF4F4');
  stage(slide, 'Tree ensemble path\nImpute + encode categories', 2.75, 3.95, 2.35, 0.95, 'EEF6FF');
  stage(slide, 'CatBoost MAE\nCatBoost RMSE', 5.7, 1.55, 1.85, 0.95);
  stage(slide, 'LightGBM\nXGBoost\nExtraTrees\nRandomForest', 5.7, 3.75, 1.85, 1.35);
  stage(slide, 'CatBoost side\n50/50 blend', 8.15, 1.55, 1.65, 0.95, 'FFF4F4');
  stage(slide, 'Weighted tree\nensemble', 8.15, 3.95, 1.65, 0.95, 'EEF6FF');
  stage(slide, 'Final blend\n67.5% CatBoost\n32.5% trees', 10.35, 2.65, 2.05, 1.15, 'FFFFFF');
  arrow(slide, 2.1, 3.15, 2.75, 2.0);
  arrow(slide, 2.1, 3.15, 2.75, 4.4);
  arrow(slide, 5.1, 2.0, 5.7, 2.0);
  arrow(slide, 5.1, 4.4, 5.7, 4.4);
  arrow(slide, 7.55, 2.0, 8.15, 2.0);
  arrow(slide, 7.55, 4.4, 8.15, 4.4);
  arrow(slide, 9.8, 2.0, 10.35, 3.0);
  arrow(slide, 9.8, 4.4, 10.35, 3.35);
}

// Slide 6
{
  const slide = pptx.addSlide();
  addBg(slide, 'Why Multiple Models?', 'One model was possible, but the ensemble reduces error variance.');
  bullet(slide, [
    'CatBoost is strong for categorical fields such as city, weather, traffic, vehicle type, and rider ID.',
    'LightGBM and XGBoost capture nonlinear numeric patterns very effectively.',
    'RandomForest and ExtraTrees add robustness against noise and outliers.',
    'Blending helps when one model overpredicts and another underpredicts.',
    'The final blend was selected because it achieved the best validated MAE.'
  ], 0.75, 1.35, 5.8, 4.25, 15);
  imageIfExists(slide, path.join(figures, 'optimized_random_holdout_mae.png'), 7.0, 1.35, 5.65, 3.45);
  slide.addText('Takeaway: multiple models are used for accuracy and stability, not complexity for its own sake.', {
    x: 7.0, y: 5.15, w: 5.6, h: 0.55, fontSize: 15, bold: true, color: C.navy, margin: 0
  });
}

// Slide 7
{
  const slide = pptx.addSlide();
  addBg(slide, 'Model Performance', 'The best validated result predicts ETA within a practical error range.');
  metricCard(slide, 'Mean absolute error', '3.081 min', 0.75, 1.35, 2.25, C.red);
  metricCard(slide, 'RMSE', '3.893 min', 3.25, 1.35, 2.25, C.orange);
  metricCard(slide, 'R squared', '0.828', 5.75, 1.35, 2.25, C.blue);
  metricCard(slide, 'Within 5 min', '81.77%', 8.25, 1.35, 2.25, C.green);
  metricCard(slide, 'Within 10 min', '98.63%', 10.75, 1.35, 2.25, C.green);
  imageIfExists(slide, path.join(figures, 'best_optimized_pred_vs_actual.png'), 0.8, 2.75, 5.3, 3.5);
  imageIfExists(slide, path.join(figures, 'optimized_split_comparison.png'), 7.0, 2.75, 5.45, 3.5);
}

// Slide 8
{
  const slide = pptx.addSlide();
  addBg(slide, 'Interactive 3D Map Simulation', 'The model output is shown as a usable delivery simulation.');
  bullet(slide, [
    'User clicks Pick start, then selects a start point on the map.',
    'User clicks Pick end, then selects the delivery point.',
    'The app snaps both points to drivable roads.',
    'OSRM returns a road-following route.',
    'The vehicle marker animates along the route.',
    'Changing parameters immediately updates ETA and simulation metrics.'
  ], 0.75, 1.35, 5.65, 4.8, 15);
  stage(slide, 'MapLibre\n3D pitched map', 7.1, 1.35, 1.85, 0.85, 'FFFFFF');
  stage(slide, 'OSRM\nroad snapping', 9.45, 1.35, 1.85, 0.85, 'FFFFFF');
  stage(slide, 'ETA adapter\nmodel logic', 7.1, 3.0, 1.85, 0.85, 'FFFFFF');
  stage(slide, 'Vehicle\nanimation', 9.45, 3.0, 1.85, 0.85, 'FFFFFF');
  stage(slide, 'Simulation\npanel', 8.25, 4.65, 1.9, 0.85, 'FFF4F4');
  arrow(slide, 8.95, 1.78, 9.45, 1.78);
  arrow(slide, 8.02, 2.2, 8.02, 3.0);
  arrow(slide, 10.38, 2.2, 10.38, 3.0);
  arrow(slide, 8.95, 3.42, 9.45, 3.42);
  arrow(slide, 10.1, 3.85, 9.7, 4.65);
}

// Slide 9
{
  const slide = pptx.addSlide();
  addBg(slide, 'Regional Analysis: North vs South', 'The app compares regional operating conditions, not just final ETA.');
  stage(slide, 'Extract city code\nfrom rider ID', 0.75, 1.55, 2.0, 0.9);
  stage(slide, 'Map city to\nNorth or South', 3.25, 1.55, 2.0, 0.9);
  stage(slide, 'Aggregate model\nparameters', 5.75, 1.55, 2.0, 0.9);
  stage(slide, 'Visualize city\nbubbles on map', 8.25, 1.55, 2.0, 0.9);
  stage(slide, 'Show difference\ntable', 10.75, 1.55, 2.0, 0.9);
  arrow(slide, 2.75, 2.0, 3.25, 2.0);
  arrow(slide, 5.25, 2.0, 5.75, 2.0);
  arrow(slide, 7.75, 2.0, 8.25, 2.0);
  arrow(slide, 10.25, 2.0, 10.75, 2.0);
  metricCard(slide, 'North average ETA', '26.37 min', 1.0, 3.35, 2.5, C.orange);
  metricCard(slide, 'South average ETA', '26.24 min', 3.8, 3.35, 2.5, C.blue);
  metricCard(slide, 'North slower by', '0.13 min', 6.6, 3.35, 2.5, C.red);
  bullet(slide, [
    'North has slightly higher jam traffic share.',
    'North has slightly higher fog/cloudy weather share.',
    'South has slightly better vehicle condition share.',
    'South has slightly more scooter deliveries.'
  ], 1.0, 4.65, 10.8, 1.35, 14);
}

// Slide 10
{
  const slide = pptx.addSlide();
  addBg(slide, 'Frontend System Architecture', 'The app is built as a clean boundary around the future model API.');
  stage(slide, 'Angular UI\nControls + panels', 0.8, 1.55, 2.0, 0.95);
  stage(slide, 'MapLibre map\n3D route view', 3.3, 1.55, 2.0, 0.95);
  stage(slide, 'OSRM routing\nSnap + route', 5.8, 1.55, 2.0, 0.95);
  stage(slide, 'Prediction adapter\nCurrent frontend logic', 8.3, 1.55, 2.0, 0.95);
  stage(slide, 'Future API\nCatBoost backend', 10.8, 1.55, 2.0, 0.95);
  arrow(slide, 2.8, 2.02, 3.3, 2.02);
  arrow(slide, 5.3, 2.02, 5.8, 2.02);
  arrow(slide, 7.8, 2.02, 8.3, 2.02);
  arrow(slide, 10.3, 2.02, 10.8, 2.02);
  bullet(slide, [
    'Today: the frontend uses a calibrated adapter based on model features and metrics.',
    'Production: replace the adapter with a backend endpoint that loads CatBoost .cbm models.',
    'The UI does not need to change when the real API becomes available.',
    'This keeps the demo useful now and deployable later.'
  ], 1.1, 3.45, 10.9, 2.1, 15);
}

// Slide 11
{
  const slide = pptx.addSlide();
  addBg(slide, 'Limitations and Risks', 'A clear model defense includes what the current system does not yet solve.');
  bullet(slide, [
    'The browser cannot run CatBoost .cbm files directly, so production needs a Python backend API.',
    'Public OSRM routing depends on network availability and public service limits.',
    'Traffic is categorical from the dataset, not true live traffic.',
    'Regional mapping depends on city-code extraction and must be maintained for new cities.',
    'Unusual events, strikes, rain bursts, or road closures may still cause large errors.',
    'The current demo is optimized for explainability and presentation, not high-volume production.'
  ], 0.85, 1.4, 11.5, 4.35, 16);
  stage(slide, 'Risk response: add real CatBoost API, live traffic feeds, route alternatives, and confidence intervals.', 1.2, 6.05, 10.9, 0.55, 'FFF4F4');
}

// Slide 12
{
  const slide = pptx.addSlide();
  addBg(slide, 'Conclusion and Next Steps', 'The project combines prediction accuracy with an explainable visual product.');
  metricCard(slide, 'Prediction quality', '3.08 min MAE', 0.9, 1.35, 2.8, C.red);
  metricCard(slide, 'Demo quality', 'Road simulation', 4.05, 1.35, 2.8, C.blue);
  metricCard(slide, 'Analysis quality', 'Regional insights', 7.2, 1.35, 2.8, C.green);
  bullet(slide, [
    'Connect the real CatBoost backend API.',
    'Add live traffic and weather feeds.',
    'Expose feature contribution explanations for judges and users.',
    'Add confidence interval around ETA.',
    'Use time-based validation for stronger production confidence.'
  ], 1.0, 3.0, 6.0, 2.6, 16);
  slide.addShape(pptx.ShapeType.roundRect, { x: 7.6, y: 3.0, w: 4.4, h: 2.35, rectRadius: 0.08, fill: { color: C.navy }, line: { color: C.navy } });
  slide.addText('Final message', { x: 7.95, y: 3.35, w: 3.6, h: 0.3, fontSize: 17, bold: true, color: C.white, margin: 0 });
  slide.addText('We built a model-backed, road-aware ETA simulator that is accurate, explainable, and ready to connect to a production prediction API.', {
    x: 7.95, y: 3.9, w: 3.55, h: 0.95, fontSize: 15, color: 'E5E7EB', fit: 'shrink', margin: 0
  });
}

pptx.writeFile({ fileName: out });
