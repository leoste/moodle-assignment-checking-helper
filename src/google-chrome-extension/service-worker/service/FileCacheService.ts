import BaseService from '@shared/service/BaseService'
import FileCacheRepository from '../repository/FileCacheRepository'
import type { FileSourceStatus } from '../../shared/business/types/FileSourceStatus'
import type { FileCacheKey } from '../../shared/business/types/StorageSchema'
import type { CachedFile } from '../../shared/business/types/CachedFile'

class FileCacheService extends BaseService {
  async getFileSources(): Promise<FileSourceStatus[]> {
    return Promise.all(FileCacheRepository.getRegistry().map(async r => ({
      ...r.fileSourceInfo,
      updatedAt: await r.getUpdatedAt(),
    })))
  }

  async updateCache(cacheKey: FileCacheKey, files: CachedFile[]): Promise<boolean> {
    const repo = FileCacheRepository.getRegistry().find(r => r.fileSourceInfo.cacheKey === cacheKey)
    if (!repo) return false
    await repo.setFiles(files)
    return true
  }
}

export const fileCacheService = new FileCacheService()
