import { ApiProperty } from '@nestjs/swagger';

export class LoginResponseDto {
  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJmY2E4M2Y5Zi0xNjE2LTQ2ZjMtODBjNy1jZjBiN2ZlMDgzMTEiLCJuYW1lIjoiU2FtaSIsImlhdCI6MTc0MTM3MjA4MywiZXhwIjoxNzQxMzczODgzfQ.b-SOifbH0-3AOmkEXla3n8aWK_H9GnYSbdNDcJUHj2M',
    description: 'Authentication token',
  })
  access_token: string;

  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJmY2E4M2Y5Zi0xNjE2LTQ2ZjMtODBjNy1jZjBiN2ZlMDgzMTEiLCJuYW1lIjoiU2FtaSIsImlhdCI6MTc0MTM3MjA4MywiZXhwIjoxNzQxMzczODgzfQ.b-SOifbH0-3AOmkEXla3n8aWK_H9GnYSbdNDcJUHj2M',
    description: 'Refresh token',
  })
  refresh_token: string;
}
