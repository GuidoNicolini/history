export type Operator = '==' | '>' | '<' | '>=' | '<=' | '!=' | 'between' | 'between-time';
export type ConditionType = 'flag' | 'stat-hero' | 'item' | 'time' | 'day' | 'dia-semana' | 'stat-npc' | 'cd' | 'relation' | 'vip' | 'random' | 'imhere' | 'activation' | 'auto-activation' | 'vip-off';

export interface GameCondition {
  id:number
  type: ConditionType; // ¿Qué vamos a evaluar?
  target: string;      // ¿Cuál bandera, estadística o ítem?
  operator: Operator;  // ¿Cómo lo comparamos?
  value: any;          // ¿Contra qué valor?
}
