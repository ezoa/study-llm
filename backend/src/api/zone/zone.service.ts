import { Injectable, HttpException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { RedisCacheService } from '../../common/cache/redis-cache.service';

const ONE_DAY_SECONDS = 24 * 60 * 60;
const ONE_HOUR_SECONDS = 1 * 60 * 60;

@Injectable()
export class ZoneService {
  private readonly baseUrl = process.env.ZONE_SERVICE_URL || 'https://dev.thomobi.com/geo/api/v1/zones';
  private readonly apiKey = process.env.ZONE_SERVICE_API_KEY || 'thomobi';

  constructor(
    private readonly httpService: HttpService,
    private readonly redisCache: RedisCacheService,
  ) {}

  async autocomplete(query: string) {
    if (!query) {
      return [];
    }
    
    const cacheKey = `zone:autocomplete:${query.trim().toLowerCase()}`;
    
    // Try to get from cache first
    const cached = await this.redisCache.get(cacheKey);
    if (cached) {
      return cached;
    }

    console.log(this.baseUrl);
    console.log(this.apiKey);
    console.log(this.baseUrl + '/autocomplete?text=' + encodeURIComponent(query) + '&apiKey=' + this.apiKey);
    
    try {
      const url = `${this.baseUrl}/autocomplete?text=${encodeURIComponent(query)}&apiKey=${this.apiKey}`;
      const response = await firstValueFrom(this.httpService.get(url));
      
      // Cache the result for one day
      await this.redisCache.set(cacheKey, response.data, ONE_DAY_SECONDS);
      
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to fetch zones', 502);
    }
  }

  async getDetail(id: string) {
    const cacheKey = `zone:detail:${id}`;
    
    // Try to get from cache first
    const cached = await this.redisCache.get(cacheKey);
    if (cached) {
      return cached;
    }
    
    try {
      const url = `${this.baseUrl}/detail?id=${encodeURIComponent(id)}&apiKey=${this.apiKey}`;
      const response = await firstValueFrom(this.httpService.get(url));
      
      // Cache the result for one day
      await this.redisCache.set(cacheKey, response.data, ONE_DAY_SECONDS);
      
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to fetch zone detail', 502);
    }
  }



  async reverseSearch(lat: string, lng: string) {
    const cacheKey = `zone:reverse:${lat}::${lat}`;
    
    // Try to get from cache first
    const cached = await this.redisCache.get(cacheKey);
    if (cached) {
      return cached;
    }
    
    try {
      const url = `${this.baseUrl}/reverse-geocode?lat=${lat}&lng=${lng}&apiKey=${this.apiKey}`;
      const response = await firstValueFrom(this.httpService.get(url));
      
      // Cache the result for one day
      await this.redisCache.set(cacheKey, response.data, ONE_HOUR_SECONDS);
      
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to fetch zone detail', 502);
    }
  }
} 