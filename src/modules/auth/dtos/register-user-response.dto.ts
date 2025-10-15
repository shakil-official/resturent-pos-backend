import { ApiProperty } from '@nestjs/swagger';

export class RegisterUserResponseDto {
  @ApiProperty({ example: '12345', description: 'The ID of the user' })
  id: string;

  @ApiProperty({
    example: 'john@example.com',
    description: 'The email of the user',
  })
  email: string;

  @ApiProperty({
    example: 'John Doe',
    description: 'The full name of the user',
  })
  full_name: string;

  @ApiProperty({
    example: '67890',
    description: 'The ID of the agency the user belongs to',
    nullable: true,
  })
  agency_id: string | null;

  @ApiProperty({ example: 'admin', description: 'The role of the user' })
  role: string;

  @ApiProperty({ example: true, description: 'Whether the user is active' })
  is_active: boolean;

  @ApiProperty({
    example: '2023-10-03T12:00:00Z',
    description: 'The date the user was created',
  })
  created_at: Date;

  @ApiProperty({
    example: '2023-10-03T12:00:00Z',
    description: 'The date the user was last updated',
  })
  updated_at: Date;
}
