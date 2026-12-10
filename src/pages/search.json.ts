import { searchIndex } from '@/core/api';
import { jsonResponse } from '@/core/json';

export const GET = () => jsonResponse(searchIndex());
