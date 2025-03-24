import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Activity } from './entities/activity.entity';
import { CreateActivityDto } from './dto/create-activity.dto';
import { UpdateActivityDto } from './dto/update-activity.dto';
import { Customer } from '../common/entities/customer.entity';
import { User } from '../common/entities/user.entity';

@Injectable()
export class ActivityService {
  private readonly logger = new Logger(ActivityService.name);

  constructor(
    @InjectRepository(Activity)
    private readonly activityRepository: Repository<Activity>,

    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createActivityDto: CreateActivityDto): Promise<Activity> {
    try {
      console.log(createActivityDto);

      this.logger.log('Creating a new activity', 'ActivityService');

      const customer = await this.customerRepository.findOne({
        where: { id: String(createActivityDto.customer_id) },
      });
      if (!customer) {
        throw new NotFoundException(
          `Customer with ID ${createActivityDto.customer_id} not found`,
        );
      }

      const user = await this.userRepository.findOne({
        where: { id: Number(createActivityDto.user_id) },
      });
      if (!user) {
        throw new NotFoundException(
          `User with ID ${createActivityDto.user_id} not found`,
        );
      }

      const activity = this.activityRepository.create({
        customer,
        user,
        activity_type: createActivityDto.activity_type,
        description: createActivityDto.description,
        scheduled_date: new Date(createActivityDto.scheduled_date),
        date_made: new Date(createActivityDto.date_made),
        state: createActivityDto.state,
        bg_color: createActivityDto.bg_color,
        all_day: createActivityDto.all_day,
        end: createActivityDto.end,
      });

      const savedActivity = await this.activityRepository.save(activity);

      this.logger.log(
        `Activity created successfully: ${savedActivity}`,
        'ActivityService',
      );

      return savedActivity;
    } catch (error) {
      this.logger.error(
        `Error in create(): ${error.message}`,
        error.stack,
        'ActivityService',
      );
      throw error;
    }
  }

  async findAll(): Promise<{
    data: Activity[];
  }> {
    try {
      this.logger.log(
        `Fetching all activities without pagination`,
        'ActivityService',
      );

      // Obtener todos los registros sin paginación
      const data = await this.activityRepository.find({
        relations: ['customer', 'user'], // Incluir relaciones si es necesario
      });

      return { data };
    } catch (error) {
      this.logger.error(
        `Error in findAll(): ${error.message}`,
        error.stack,
        'ActivityService',
      );
      throw error;
    }
  }

  async findOne(id: number): Promise<Activity> {
    try {
      this.logger.log(`Fetching activity with ID: ${id}`, 'ActivityService');

      const activity = await this.activityRepository.findOne({
        where: { id: Number(id) },
      });

      if (!activity) {
        this.logger.warn(`Activity with ID ${id} not found`, 'ActivityService');
        throw new NotFoundException(`Activity with ID ${id} not found`);
      }

      this.logger.log(
        `Activity found: ${activity.activity_type}`,
        'ActivityService',
      );
      return activity;
    } catch (error) {
      this.logger.error(
        `Error in findOne(): ${error.message}`,
        error.stack,
        'ActivityService',
      );
      throw error;
    }
  }

  async update(
    id: number,
    updateActivityDto: UpdateActivityDto,
  ): Promise<Activity> {
    try {
      this.logger.log(`Updating activity with ID: ${id}`, 'ActivityService');

      const activity = await this.findOne(id);

      Object.assign(activity, updateActivityDto);
      const updatedActivity = await this.activityRepository.save(activity);

      this.logger.log(
        `Activity updated successfully: ${updatedActivity.id}`,
        'ActivityService',
      );
      return updatedActivity;
    } catch (error) {
      this.logger.error(
        `Error in update(): ${error.message}`,
        error.stack,
        'ActivityService',
      );
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      this.logger.log(`Deleting activity with ID: ${id}`, 'ActivityService');

      const activity = await this.findOne(id);
      await this.activityRepository.remove(activity);

      this.logger.log(
        `Activity deleted successfully: ${id}`,
        'ActivityService',
      );
    } catch (error) {
      this.logger.error(
        `Error in remove(): ${error.message}`,
        error.stack,
        'ActivityService',
      );
      throw error;
    }
  }
}
