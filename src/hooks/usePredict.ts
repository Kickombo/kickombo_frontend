'use client'

import { useMutation } from '@apollo/client/react'
import { PREDICT, PredictVariables, WITHDRAW_PREDICTION } from '@/graphql/predictions/documents'

/** Make, change or withdraw a pick; the match (split, your pick) and feeds refresh after */
export function usePredict() {
  const refetchQueries = ['Match', 'Feed', 'MatchThread', 'MyStanding']
  const [predict, { loading: predicting }] = useMutation(PREDICT, { refetchQueries })
  const [withdraw, { loading: withdrawing }] = useMutation(WITHDRAW_PREDICTION, { refetchQueries })

  return {
    busy: predicting || withdrawing,
    predict: (variables: PredictVariables) => predict({ variables }),
    withdraw: (matchId: string) => withdraw({ variables: { match_id: matchId } }),
  }
}
