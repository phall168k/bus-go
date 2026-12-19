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
import { StationService } from './station.service';
import { CreateStationRequestDto } from './dto/create-station-request.dto';
import { UpdateStationRequestDto } from './dto/update-station-request.dto';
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
import { StationResponseDto } from './dto/station-response.dto';
import { CurrentUser } from '@nestjs/authentication';
import { UserResponseDto } from '../../system/user/dto/user-response.dto';
import { ApiPaginationResponseDto } from '@/common/pagination/dto/api-pagination-response.decorator';
import { PaginationRequestDto } from '@/common/pagination/dto/pagination-request.dto';
import { PaginationResponseDto } from '@/common/pagination/dto/pagination-response.dto';
import { Can } from '@nestjs/authorization';
import { StationSelectOptionResponseDto } from './dto/station-select-option-response.dto';

@ApiTags('Stations')
@ApiBearerAuth(SWAGGER_TOKEN_NAME)
@Controller({
  path: 'admin/master-data/stations',
  version: '1',
})
export class StationController {
  constructor(private readonly StationService: StationService) {}

  @Post()
  @Permissions('station-create')
  @ApiOperation({ summary: 'Create a Station' })
  @ApiOkResponse({ type: StationResponseDto })
  @ApiConflictResponse({ description: 'Station already created' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public create(@Body() dto: CreateStationRequestDto, @CurrentUser() user: UserResponseDto): Promise<StationResponseDto> {
    return this.StationService.create({
      ...dto,
      createdById: user.id,
    });
  }

  @Get()
  @Permissions('station-read')
  @ApiOperation({ summary: 'Find all stations' })
  @ApiPaginationResponseDto(StationResponseDto)
  public findAll(@Query() dto: PaginationRequestDto): Promise<PaginationResponseDto<StationResponseDto>> {
    return this.StationService.list(dto);
  }

  @Get('select-options')
  @Can.Anyone()
  @ApiOperation({ summary: 'Find all station for select options' })
  @ApiOkResponse({ type: [StationSelectOptionResponseDto] })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public findAllForSelectOptions(): Promise<StationSelectOptionResponseDto[]> {
    return this.StationService.findAllForSelectOptions();
  }
  
  @Get(':id')
  @Permissions('station-read')
  @ApiOperation({ summary: 'Find a Station by id' })
  @ApiOkResponse({ type: StationResponseDto })
  @ApiNotFoundResponse({ description: 'Station not found' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public findOne(@Param('id', ParseIntPipe) id: number): Promise<StationResponseDto> {
    return this.StationService.findOne(id);
  }

  @Put(':id')
  @Permissions('station-update')
  @ApiOperation({ summary: 'Update a station by id' })
  @ApiOkResponse({ type: StationResponseDto })
  @ApiNotFoundResponse({ description: 'Station not found' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateStationRequestDto): Promise<StationResponseDto> {
    return this.StationService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('station-delete')
  @ApiOperation({ summary: 'Delete a station by id' })
  @ApiOkResponse({ description: 'Station deleted successfully' })
  @ApiNotFoundResponse({ description: 'Station not found' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.StationService.remove(id);
  }
}
