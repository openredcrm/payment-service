import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  Query,
  UseGuards,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse as SwaggerApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { ActivityService } from './activity.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Role } from '../auth/enums/role.enum';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Logger } from '@nestjs/common';
import { ApiResponse } from '../common/helpers/response.helper';

@ApiTags('Activities')
@ApiBearerAuth()
// @UseGuards(JwtAuthGuard, RolesGuard)
@Controller('activities')
export class ActivityController {
  private readonly logger = new Logger(ActivityController.name);

  constructor(private readonly activityService: ActivityService) {}

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a new activity' })
  @SwaggerApiResponse({
    status: HttpStatus.CREATED,
    description: 'Activity successfully created',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Customer or User not found',
  })
  async create(@Body() createActivityDto: CreateActivityDto) {
    try {
      console.log(createActivityDto);
      this.logger.log('Creating a new activity...');
      const activity = await this.activityService.create(createActivityDto);

      return ApiResponse.created('Activity created successfully', {
        id: activity.id,
        activity_type: activity.activity_type,
        description: activity.description,
        scheduled_date: activity.scheduled_date,
        state: activity.state,
        customer_id: activity.customer.id,
        user_id: activity.user.id,
        created_at: activity.created_at,
      });
    } catch (error) {
      this.logger.error(`Error creating activity: ${error.message}`);
      throw error;
    }
  }

  @Get()
  @Roles(Role.ADMIN, Role.USER)
  @ApiOperation({ summary: 'Get all activities without pagination' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'List of all activities',
  })
  async findAll() {
    try {
      this.logger.log(`Fetching all activities without pagination`);
      return await this.activityService.findAll();
    } catch (error) {
      this.logger.error(`Error fetching activities: ${error.message}`);
      throw error;
    }
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.USER)
  @ApiOperation({ summary: 'Get activity by ID' })
  @SwaggerApiResponse({ status: HttpStatus.OK, description: 'Activity found' })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Activity not found',
  })
  async findOne(@Param('id') id: number) {
    try {
      this.logger.log(`Fetching activity with ID: ${id}`);
      return await this.activityService.findOne(id);
    } catch (error) {
      this.logger.error(`Error fetching activity: ${error.message}`);
      throw error;
    }
  }

  @Put(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update an activity' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'Activity successfully updated',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Activity not found',
  })
  async update(
    @Param('id') id: number,
    @Body() updateActivityDto: UpdateActivityDto,
  ) {
    try {
      this.logger.log(`Updating activity with ID: ${id}`);
      return await this.activityService.update(id, updateActivityDto);
    } catch (error) {
      this.logger.error(`Error updating activity: ${error.message}`);
      throw error;
    }
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete an activity' })
  @SwaggerApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Activity successfully deleted',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Activity not found',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: number) {
    try {
      this.logger.log(`Deleting activity with ID: ${id}`);
      await this.activityService.remove(id);
    } catch (error) {
      this.logger.error(`Error deleting activity: ${error.message}`);
      throw error;
    }
  }
}
