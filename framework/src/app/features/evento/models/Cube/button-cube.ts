import {Cube} from './cube';

export interface ButtonCube extends Cube{
  text: string
  conditions: number[]
  cubeAction: CubeAction
}



export type ActionType = 'redirection' | 'save' | 'buy' | 'launchevento' | 'flag' | 'boolFlag' | 'cheats' | 'str' | 'agy' | 'int' | 'cha' | 'allArousalNPC' | 'allCorrNpc' | 'time'

export interface CubeAction {

  type: ActionType;
  value: any;
}
