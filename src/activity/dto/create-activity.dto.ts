import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsDateString,
  IsBoolean,
  IsNumber,
  IsDate,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateActivityDto {
  @ApiProperty({ description: 'Type of the activity' })
  @IsNotEmpty()
  @IsString()
  activity_type: string;

  @ApiProperty({ description: 'Description of the activity', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: 'Scheduled date for the activity' })
  @IsNotEmpty()
  @IsDate()
  scheduled_date: Date;

  @ApiProperty({ description: 'Date when the activity was made' })
  @IsNotEmpty()
  @IsDate()
  date_made: Date;

  @ApiProperty({ description: 'State of the activity', required: false })
  @IsOptional()
  @IsBoolean()
  state?: Boolean;

  @ApiProperty({
    description: 'End date and time for the activity',
    required: false,
  })
  @IsOptional()
  @IsDate()
  end?: Date;

  @ApiProperty({
    description: 'Indicates if the activity is an all-day event',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  all_day?: boolean;

  @ApiProperty({
    description: 'Background color for the activity',
    required: false,
  })
  @IsOptional()
  @IsString()
  bg_color?: string;

  @ApiProperty({
    description: 'Indicates if the activity is draggable',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  draggable?: boolean;

  @ApiProperty({ description: 'Customer ID associated with the activity' })
  @IsNotEmpty()
  @IsNumber()
  customer_id: number;

  @ApiProperty({ description: 'User ID associated with the activity' })
  @IsNotEmpty()
  @IsNumber()
  user_id: number;
}
