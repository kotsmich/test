import { createAction, props } from '@ngrx/store';

export const getAllProductsRequest = createAction('[Products Page] Get All Products request');
export const getAllProductsSuccess  = createAction('[Products Page] Get All Products success',props<{list: any}>());

export const productAddedRequest  = createAction('[Products Page] Add product request',props<{product: any}>());
export const productAddedSuccess  = createAction('[Products Page] Add product success',props<{product: any}>());

// export const awayScore = createAction('[Scoreboard Page] Away Score');
// export const resetScore = createAction('[Scoreboard Page] Score Reset');
// export const setScores = createAction('[Scoreboard Page] Set Scores', props<{game: Game}>());