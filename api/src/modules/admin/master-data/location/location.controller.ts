import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  Delete, 
  Query,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { LocationService } from './location.service';
import { CreateLocationRequestDto } from './dto/create-location-request.dto';
import { UpdateLocationRequestDto } from './dto/update-location-request.dto';
import { 
  ApiBearerAuth, 
  ApiConflictResponse, 
  ApiForbiddenResponse, 
  ApiInternalServerErrorResponse, 
  ApiNotFoundResponse, 
  ApiOkResponse, 
  ApiOperation, 
  ApiTags, 
  ApiUnauthorizedResponse 
} from '@nestjs/swagger';
import { SWAGGER_TOKEN_NAME } from '@/swagger/config';
import { Permissions } from '@/modules/auth/decorators/permission.decorator';
import { LocationResponseDto } from './dto/location-response.dto';
import { CurrentUser } from '@nestjs/authentication';
import { UserResponseDto } from '../../system/user/dto/user-response.dto';
import { ApiPaginationResponseDto } from '@/common/pagination/dto/api-pagination-response.decorator';
import { PaginationRequestDto } from '@/common/pagination/dto/pagination-request.dto';
import { PaginationResponseDto } from '@/common/pagination/dto/pagination-response.dto';
import { Can } from '@nestjs/authorization';
import { LocationSelectOptionResponseDto } from './dto/location-select-option-response.dto';

@ApiTags('Locations')
@ApiBearerAuth(SWAGGER_TOKEN_NAME)
@Controller({
  path: 'admin/master-data/locations',
  version: '1',
})
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  @Post()
  @Permissions('location-create')
  @ApiOperation({ summary: 'Create a location' })
  @ApiOkResponse({ type: LocationResponseDto })
  @ApiConflictResponse({ description: 'Location already created' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public create(@Body() dto: CreateLocationRequestDto, @CurrentUser() user: UserResponseDto): Promise<LocationResponseDto> {
    return this.locationService.create({
      ...dto,
      createdById: user.id,
    });
  }

  @Get()
  @Permissions('location-read')
  @ApiOperation({ summary: 'Find all locations' })
  @ApiPaginationResponseDto(LocationResponseDto)
  public findAll(@Query() dto: PaginationRequestDto): Promise<PaginationResponseDto<LocationResponseDto>> {
    return this.locationService.list(dto);
  }

  @Get('select-options')
  @Can.Anyone()
  @ApiOperation({ summary: 'Find all locations for select options' })
  @ApiOkResponse({ type: [LocationSelectOptionResponseDto] })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public findAllForSelectOptions(): Promise<LocationSelectOptionResponseDto[]> {
    return this.locationService.findAllForSelectOptions();
  }
  
  @Get(':id')
  @Permissions('location-read')
  @ApiOperation({ summary: 'Find a location by id' })
  @ApiOkResponse({ type: LocationResponseDto })
  @ApiNotFoundResponse({ description: 'Location not found' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public findOne(@Param('id', ParseIntPipe) id: number): Promise<LocationResponseDto> {
    return this.locationService.findOne(id);
  }

  @Put(':id')
  @Permissions('location-update')
  @ApiOperation({ summary: 'Update a location by id' })
  @ApiOkResponse({ type: LocationResponseDto })
  @ApiNotFoundResponse({ description: 'Location not found' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLocationRequestDto): Promise<LocationResponseDto> {
    return this.locationService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('location-delete')
  @ApiOperation({ summary: 'Delete a location by id' })
  @ApiOkResponse({ description: 'Location deleted successfully' })
  @ApiNotFoundResponse({ description: 'Location not found' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.locationService.remove(id);
  }
}
