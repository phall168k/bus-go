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
import { OperatorService } from './operator.service';
import { CreateOperatorRequestDto } from './dto/create-operator-request.dto';
import { UpdateOperatorRequestDto } from './dto/update-operator-request.dto';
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
import { OperatorResponseDto } from './dto/operator-response.dto';
import { CurrentUser } from '@nestjs/authentication';
import { UserResponseDto } from '../../system/user/dto/user-response.dto';
import { ApiPaginationResponseDto } from '@/common/pagination/dto/api-pagination-response.decorator';
import { PaginationRequestDto } from '@/common/pagination/dto/pagination-request.dto';
import { PaginationResponseDto } from '@/common/pagination/dto/pagination-response.dto';
import { Can } from '@nestjs/authorization';
import { OperatorSelectOptionResponseDto } from './dto/operator-select-option-response.dto';

@ApiTags('Operators')
@ApiBearerAuth(SWAGGER_TOKEN_NAME)
@Controller({
  path: 'admin/fleet/operators',
  version: '1',
})
export class OperatorController {
  constructor(private readonly operatorService: OperatorService) {}

  @Post()
  @Permissions('operator-create')
  @ApiOperation({ summary: 'Create a operator' })
  @ApiOkResponse({ type: OperatorResponseDto })
  @ApiConflictResponse({ description: 'Operator already created' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public create(@Body() dto: CreateOperatorRequestDto, @CurrentUser() user: UserResponseDto): Promise<OperatorResponseDto> {
    return this.operatorService.create({
      ...dto,
      createdById: user.id,
    });
  }

  @Get()
  @Permissions('operator-read')
  @ApiOperation({ summary: 'Find all operators' })
  @ApiPaginationResponseDto(OperatorResponseDto)
  public findAll(@Query() dto: PaginationRequestDto): Promise<PaginationResponseDto<OperatorResponseDto>> {
    return this.operatorService.list(dto);
  }

  @Get('select-options')
  @Can.Anyone()
  @ApiOperation({ summary: 'Find all operators for select options' })
  @ApiOkResponse({ type: [OperatorSelectOptionResponseDto] })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public findAllForSelectOptions(): Promise<OperatorSelectOptionResponseDto[]> {
    return this.operatorService.findAllForSelectOptions();
  }
  
  @Get(':id')
  @Permissions('Operator-read')
  @ApiOperation({ summary: 'Find a operator by id' })
  @ApiOkResponse({ type: OperatorResponseDto })
  @ApiNotFoundResponse({ description: 'Operator not found' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public findOne(@Param('id', ParseIntPipe) id: number): Promise<OperatorResponseDto> {
    return this.operatorService.findOne(id);
  }

  @Put(':id')
  @Permissions('operator-update')
  @ApiOperation({ summary: 'Update a operator by id' })
  @ApiOkResponse({ type: OperatorResponseDto })
  @ApiNotFoundResponse({ description: 'Operator not found' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateOperatorRequestDto): Promise<OperatorResponseDto> {
    return this.operatorService.update(id, dto);
  }

  @Delete(':id')
  @Permissions('operator-delete')
  @ApiOperation({ summary: 'Delete a operator by id' })
  @ApiOkResponse({ description: 'Operator deleted successfully' })
  @ApiNotFoundResponse({ description: 'Operator not found' })
  @ApiUnauthorizedResponse({ description: 'Unauthorized' })
  @ApiForbiddenResponse({ description: 'Forbidden' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  public remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.operatorService.remove(id);
  }
}
