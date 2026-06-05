export interface Syncable {
  id: string;
  updatedAt: number;
  version: number;
}

export interface Conflict<T extends Syncable> {
  local: T;
  remote: T;
}

/**
 * Basic conflict resolution logic (Last-Write-Wins fallback)
 */
export function resolveConflict<T extends Syncable>(local: T, remote: T): T | Conflict<T> {
  // If remote version is much higher or timestamp is newer, but local also has changes
  // In a real app, we'd check if local was modified since last sync
  
  if (remote.version > local.version || remote.updatedAt > local.updatedAt) {
    // Remote is newer, but let's check if they are "conflicting"
    // For simplicity: if versions differ by more than 1, or timestamps are close but values differ
    
    // Returning a conflict for the user to decide if it's a "substantial" change
    // Otherwise just return the latest
    return { local, remote };
  }
  
  return local; // Local is up to date or newer
}

/**
 * Merges two entities if possible, or flags conflict
 */
export function syncEntity<T extends Syncable>(local: T, remote: T): T {
  const resolution = resolveConflict(local, remote);
  
  if ("local" in resolution && "remote" in resolution) {
    // In a real app, show UI. Here we just take the latest for the functional prototype
    return remote.updatedAt > local.updatedAt ? remote : local;
  }
  
  return resolution as T;
}
