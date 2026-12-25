import { IsDefined, IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

// An admin's invite for one client: the client signs up with this email and
// gets a workspace of their own, while public sign-up stays closed
export class CreateClientInviteDto {
  @IsEmail()
  @IsDefined()
  @MaxLength(254)
  email: string;

  @IsString()
  @IsDefined()
  @MinLength(3)
  @MaxLength(128)
  company: string;
}
