# Zomato ETA Model Judge Q&A

## 1. Why this model?

We chose this model because the problem is a structured tabular regression problem, not an image or text problem.

The dataset has mixed feature types: numeric values like distance, age, rating, prep time, and categorical values like city, traffic, weather, vehicle type, festival, and order type. Tree-based models perform very well on this kind of data.

The final model is a blended ensemble because no single model captures every pattern perfectly. CatBoost is strong with categorical features, while LightGBM, XGBoost, ExtraTrees, and RandomForest capture different nonlinear relationships. Blending them reduces individual model bias and gives a more stable ETA prediction.

The result supports the choice: the best blend achieved about `3.08 minutes MAE`, with around `81.8%` of predictions within 5 minutes and `98.6%` within 10 minutes. So it is accurate enough for an ETA use case and still interpretable enough to explain feature effects like traffic, weather, distance, and region.

## 2. But why multiple models? Couldn’t you do it with one model?

Yes, we could use one model, and CatBoost alone was already strong.

But we used multiple models because different tree models make different kinds of errors. For example:

- CatBoost is very good with categorical features like city, traffic, weather, vehicle type, and rider ID.
- LightGBM and XGBoost are strong gradient boosting models and capture nonlinear numeric patterns well.
- RandomForest and ExtraTrees add robustness because they are less sensitive to small noise and outliers.

The goal was not just to get one good prediction, but to reduce error variance. By blending models, if one model overpredicts for a certain case and another underpredicts, the final average can be closer to the real ETA.

The result confirms this: the final blend reached about `3.08 min MAE`, better than the individual models in the comparison. So one model was possible, but the ensemble gave more stable and accurate predictions.

## 3. How does this work?

It works in four steps.

First, we take the order details: restaurant location, delivery location, traffic, weather, rider rating, vehicle type, vehicle condition, order type, festival status, multiple deliveries, and pickup time.

Second, we create useful features from raw data. For example:

- distance between restaurant and customer
- prep time from order placed to pickup
- peak-hour flag
- traffic severity
- weather severity
- city code
- north/south region
- vehicle and traffic combinations

Third, these features go into the trained models. Each model predicts delivery time in minutes. CatBoost handles categorical fields well, while LightGBM, XGBoost, RandomForest, and ExtraTrees learn other nonlinear patterns.

Finally, we blend the predictions. The final prediction is mostly CatBoost, plus the other tree ensemble. That gives one ETA value, like `28 minutes`.

In the frontend, when a user picks start and end points, we snap them to roads, calculate route distance, apply the selected traffic/weather/vehicle parameters, and show a simulated delivery path with the predicted ETA.

## 4. What did we build?

We built an interactive ETA simulation dashboard.

The user can pick a start point and an end point on the map. The app snaps those points to roads, generates a road-following route, predicts the delivery ETA, and animates a vehicle along the path.

The user can also change important parameters like traffic, weather, vehicle type, order type, rider rating, prep time, vehicle condition, festival status, and extra deliveries. The ETA updates based on these inputs.

We also added a regional analysis mode that compares North and South India across delivery time, distance, traffic, weather, vehicle condition, vehicle type, festival orders, and extra deliveries.

## 5. What metrics prove the model is good?

The best validated model in the bundle is:

`FinalBlend_CatBoost_and_LGBM_XGB_Trees`

Its performance:

- MAE: `3.08113 minutes`
- RMSE: `3.89321 minutes`
- R2: `0.828`
- Within 3 minutes: `56.07%`
- Within 5 minutes: `81.77%`
- Within 10 minutes: `98.63%`

For an ETA use case, MAE is the most important metric because it directly tells us the average prediction error in minutes. An MAE of around 3 minutes is practical and understandable.

## 6. Why is CatBoost important here?

CatBoost is important because the dataset has many categorical features: city, rider ID, traffic condition, weather, vehicle type, order type, festival, and restaurant code.

CatBoost handles categorical variables natively, so it can learn from these fields without needing heavy manual encoding. That makes it a strong choice for this dataset.

It also helps avoid losing information from categories like city or traffic type, which are very important for ETA prediction.

## 7. What are the most important features?

The most important feature groups are:

- route distance
- traffic density
- weather condition
- prep time
- rider rating
- vehicle type
- vehicle condition
- multiple deliveries
- festival flag
- order time and peak-hour indicators
- city and regional group

Distance gives the base travel time. Traffic, weather, and vehicle condition adjust the difficulty of travel. Prep time and multiple deliveries add operational delay. City and region capture location-based patterns.

## 8. Why did you analyze North vs South India?

The challenge specifically asks for regional effect analysis. We extracted the city code from each order and classified cities into North and South groups.

Then we compared both regions on model-relevant parameters, not just ETA. We looked at:

- average delivery time
- average distance
- rider rating
- prep wait
- jam/high traffic share
- fog/cloudy weather share
- vehicle type split
- vehicle condition
- extra deliveries
- festival orders
- metropolitan order share

The difference in average ETA is small: North is about `0.13 minutes` slower than South in the cleaned data. But the regional view is still useful because it shows small operational differences in traffic, weather, vehicle condition, and order mix.

## 9. What did the North vs South analysis show?

North and South are quite close overall.

Key observations:

- North average ETA: `26.37 min`
- South average ETA: `26.24 min`
- North is about `0.13 min` slower on average.
- North has slightly higher jam traffic share.
- North has slightly higher cloudy/fog-related weather share.
- South has slightly better vehicle condition share.
- South has slightly more scooter deliveries.

So the main conclusion is that region alone does not create a huge ETA gap, but regional operating conditions still differ slightly and can be visualized city by city.

## 10. Why use a 3D map simulation?

The model predicts ETA, but a number alone is not very explainable.

The 3D map makes the prediction easier to understand. It shows:

- where the delivery starts
- where it ends
- the road-following route
- distance
- ETA
- remaining time
- vehicle movement
- how parameter changes affect the simulation

This turns the model from a backend prediction into an interactive decision tool.

## 11. How do you ensure the route is realistic?

We do not draw a random straight line between two points.

When the user picks a start or end point, the app snaps the selected coordinate to the nearest drivable road. Then it fetches a road-following route using OSRM. The vehicle simulation follows that route geometry.

This makes the route visually and geographically closer to a real delivery path.

## 12. What are the limitations?

The main limitations are:

- The frontend currently uses a calibrated prediction adapter, not the actual `.cbm` CatBoost model directly.
- The real CatBoost model needs a backend API because browser JavaScript cannot run `.cbm` files natively.
- The map uses OSRM public routing, so route availability depends on network access.
- The original dataset may not contain real-time traffic, only labeled traffic categories.
- Regional classification is based on city code mapping, so unknown cities need a maintained mapping.
- The model predicts ETA from historical data, so unusual events may still cause error.

## 13. How would you deploy this?

I would deploy it as two parts.

Frontend:

- Angular app
- MapLibre map
- OSRM route snapping/routing
- parameter controls and simulation UI

Backend:

- Python FastAPI or Flask service
- load CatBoost `.cbm` models
- run the same feature engineering as training
- return predicted ETA, confidence, and feature explanation

The frontend would call an endpoint like:

```http
POST /predict-eta
```

with route coordinates and delivery parameters. The backend would return:

```json
{
  "etaMinutes": 28,
  "confidence": 91,
  "distanceKm": 6.4,
  "region": "South"
}
```

## 14. What improvements would you make next?

The next improvements would be:

- connect the real CatBoost backend API
- add real-time traffic data
- add route alternatives
- add feature contribution explanations
- add confidence intervals, not only one ETA
- add city-level filters for regional analysis
- train a separate model for surge/high-demand periods
- validate with time-based splits, not only random and city holdout splits

These improvements would make the model more production-ready and more explainable.
