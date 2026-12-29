import { gql, TypedDocumentNode } from '@apollo/client'

// Contract: backend/docs/frontend_guide/0011_safety.md
type PersonAction = TypedDocumentNode<Record<string, boolean>, { user_id: string }>

export const BLOCK: PersonAction = gql`mutation Block($user_id: ID!) { block(user_id: $user_id) }`
export const UNBLOCK: PersonAction = gql`mutation Unblock($user_id: ID!) { unblock(user_id: $user_id) }`
export const MUTE: PersonAction = gql`mutation Mute($user_id: ID!) { mute(user_id: $user_id) }`
export const UNMUTE: PersonAction = gql`mutation Unmute($user_id: ID!) { unmute(user_id: $user_id) }`
